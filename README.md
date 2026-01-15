# Customer Support Chat Bot

A modern, dark-themed customer support chat bot that can be integrated into any website. Works with OpenAI API integration or can use mock responses in demo mode.

## Features

- 🎨 Modern dark theme design
- 💬 Real-time customer support chat interface
- 🤖 OpenAI API integration for intelligent responses
- 🎭 Demo mode (mock responses) for testing
- 📱 Responsive design - works on all devices
- ⚡ Smooth and fast animations
- 🛒 Customer support focused responses
- 🔄 24/7 availability

## Installation

1. Copy the files to a folder
2. Open the `index.html` file in a web browser
3. Or run it using a web server

## Website Integration

See `INTEGRATION.md` for detailed instructions on how to integrate this chat bot into your website. Quick options:

- **Simple Embed**: Use iframe to embed in your site
- **Floating Widget**: Add a floating chat button
- **Direct Integration**: Copy code directly into your site

### Running with Local Server

**With Python:**
```bash
python -m http.server 8000
```

**With Node.js:**
```bash
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## Using OpenAI API

To use the real OpenAI API for intelligent customer support:

1. Open the `script.js` file
2. Replace the `apiKey` value in the `CONFIG` object with your OpenAI API key:
   ```javascript
   const CONFIG = {
       apiKey: 'sk-your-api-key-here',
       useMockResponses: false,  // Set to false for real API
       // ...
   };
   ```
3. Set `useMockResponses` to `false`
4. Customize the system message to match your business needs (see `script.js` line 153)

### Getting an API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign in to your account
3. Create a new key from the API Keys section
4. Store the key securely

## Demo Mode

By default, the application runs in demo mode. In this mode, no real API calls are made; instead, predefined customer support mock responses are used. This is perfect for:
- Testing the interface
- Demonstrating to clients
- Development without API costs

## File Structure

```
├── index.html      # Main HTML file
├── style.css       # Stylesheet
├── script.js       # JavaScript functions
└── README.md       # This file
```

## Customization

### Changing Colors

You can customize the theme colors by changing the color values in the `style.css` file:

- Green accent: `#10b981` (change to your brand color)
- Teal accent: `#14b8a6` (change to your secondary color)
- Dark background: `#0f172a`, `#1e293b`

### Customizing Customer Support Responses

1. **Mock Responses**: Edit the `mockResponses` array in `script.js` for demo mode
2. **System Message**: Modify the system message in `sendToOpenAI` function to match your business
3. **Keywords**: Update `getMockResponse` function to handle your specific support scenarios

### Branding

- Update header text in `index.html`
- Change initial welcome message
- Add your company logo
- Customize footer text

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is free to use.

## Customer Support Features

The chat bot is optimized for customer support scenarios:
- Handles common questions (orders, refunds, shipping, etc.)
- Professional and friendly tone
- Solution-oriented responses
- Can be customized for your specific business needs

## Notes

- Never upload your API key to public repositories
- Use environment variables or backend proxy for API keys in production
- If you encounter CORS issues, run it using a web server
- For production use, consider implementing a backend proxy for API calls
- See `INTEGRATION.md` for detailed integration instructions
