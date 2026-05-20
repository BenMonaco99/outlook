# Quick Start Guide

## Step 1: Get Your Claude API Key

1. Go to [https://console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in to your account
3. Navigate to the API keys section
4. Create a new API key
5. Copy the key (it starts with `sk-ant-`)

## Step 2: Configure the App

1. Open `.env` file in the root directory
2. Replace `your_claude_api_key_here` with your actual API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxxxxxxxx
   ```
3. Save the file

## Step 3: Run the App

After npm finishes installing (npm install), run:

```bash
npm run dev
```

This will:
- Start Webpack to build the project
- Launch the Electron app

## Step 4: Use the App

1. **Load an email:**
   - Download an email as `.eml` file from Outlook
   - Drag and drop it into the app, OR
   - Copy the email text and paste it into the drop zone

2. **Configure response:**
   - Choose a tone (professional, casual, friendly, etc.)
   - Choose a style (brief, detailed, bullets, conversational)
   - Optionally add context like "mention the Q4 budget proposal"

3. **Generate:**
   - Click "Draft Response"
   - Watch as Claude generates your email

4. **Refine:**
   - Edit the generated text if needed
   - Click "Copy" to copy to your clipboard
   - Paste into Outlook and send!

## Troubleshooting

### "ANTHROPIC_API_KEY not set" error
- Make sure `.env` file exists in the root directory
- Make sure it contains your API key
- Restart the app after updating `.env`

### Build errors
- Delete `node_modules` folder and `dist` folder
- Run `npm install` again
- Run `npm run dev`

### App doesn't start
- Check that you have Node.js 16+ installed: `node --version`
- Check npm is working: `npm --version`
- Try running `npm run build` first to ensure everything builds
