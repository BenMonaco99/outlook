# Email Response Assistant

A desktop application that helps you draft email responses using Claude AI. Simply drag and drop an email, choose your desired tone and style, and let Claude help you write the perfect response.

## Features

- 📧 **Drag & Drop Email Support** - Drop .eml files or paste email text directly
- 🎨 **Multiple Tones** - Professional, Casual, Friendly, Assertive, Diplomatic
- 📝 **Response Styles** - Brief, Detailed, Bullet Points, Conversational
- ✏️ **Edit Responses** - Fine-tune Claude's suggestions before using
- 💾 **Response History** - Keep track of previously generated responses
- ⚡ **Streaming Responses** - See responses being generated in real-time

## Prerequisites

- Node.js 16+ and npm
- Claude API key from [Anthropic](https://console.anthropic.com)

## Setup

1. **Clone or extract the repository**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Add your Claude API key to `.env`:**
   ```
   ANTHROPIC_API_KEY=sk-ant-your-api-key-here
   ```

## Development

**Run the app in development mode:**
```bash
npm run dev
```

This starts the Webpack dev server with hot reloading.

## Building

**Build for production:**
```bash
npm run build
```

**Package as executable:**
```bash
npm run dist
```

This creates a distributable app in the `dist` folder.

## Usage

1. **Load an email:**
   - Drag and drop a `.eml` file or email text into the drop zone
   - Email headers will be automatically parsed

2. **Configure response:**
   - Select desired **Tone** (professional, casual, etc.)
   - Select desired **Style** (brief, detailed, etc.)
   - Add optional context/instructions if needed

3. **Generate response:**
   - Click "Draft Response"
   - Watch the response stream in real-time

4. **Edit & Use:**
   - Click "Edit" to modify the generated text
   - Click "Copy" to copy to clipboard
   - Click "Save" to add to response history
   - Click "Regenerate" to try again with different settings

## Architecture

- **Electron** - Desktop app framework
- **React** - UI components
- **Claude API** - AI-powered response generation
- **IPC** - Secure communication between processes

## Security

- Context isolation enabled
- No Node.js integration in renderer process
- Preload script validates all IPC messages
- API key stored in environment variables only

## License

MIT
