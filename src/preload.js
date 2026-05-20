const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('emailApp', {
  draftResponse: (emailContent, tone, style, customContext) =>
    ipcRenderer.invoke('draft-response', emailContent, tone, style, customContext),

  onResponseChunk: (callback) => {
    ipcRenderer.on('response-chunk', (_event, chunk) => callback(chunk));
  },

  onResponseComplete: (callback) => {
    ipcRenderer.on('response-complete', (_event, response) => callback(response));
  },

  onResponseError: (callback) => {
    ipcRenderer.on('response-error', (_event, error) => callback(error));
  }
});
