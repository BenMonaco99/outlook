require('dotenv').config();
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { streamEmailResponse } = require('./claude-handler');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  const startUrl = `file://${path.join(__dirname, '../dist/renderer.html')}`;
  mainWindow.loadURL(startUrl);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.on('ready', () => {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('ANTHROPIC_API_KEY not set in environment');
  }
  createWindow();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createWindow();
  }
});

ipcMain.handle('draft-response', async (event, emailContent, tone, style, customContext) => {
  try {
    let fullResponse = '';

    const stream = await streamEmailResponse(emailContent, tone, style, customContext);

    for await (const chunk of stream) {
      if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
        const text = chunk.delta.text;
        fullResponse += text;
        event.sender.send('response-chunk', text);
      }
    }

    event.sender.send('response-complete', fullResponse);
    return fullResponse;
  } catch (error) {
    event.sender.send('response-error', error.message);
    throw error;
  }
});
