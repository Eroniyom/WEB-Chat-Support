# Customer Support Chat Bot - Integration Guide

## Overview

This is a customer support chat bot that can be integrated into any website. It uses OpenAI API to provide intelligent customer support responses.

## Features

- ✅ Professional customer support interface
- ✅ 24/7 availability
- ✅ Intelligent responses via OpenAI API
- ✅ Demo mode for testing
- ✅ Responsive design
- ✅ Easy to customize

## Quick Integration

### Method 1: Simple Embed (Recommended)

Add this to your website's HTML where you want the chat bot to appear:

```html
<!-- Add before closing </body> tag -->
<iframe 
    src="path/to/your/chat-bot/index.html" 
    width="100%" 
    height="600px" 
    frameborder="0"
    style="border: none;">
</iframe>
```

### Method 2: Direct Integration

1. Copy all files (`index.html`, `style.css`, `script.js`) to your website directory
2. Include the chat bot in your page:

```html
<div id="chatbot-container">
    <!-- Copy the content from index.html here -->
</div>
```

### Method 3: Floating Widget (Best for Production)

Create a floating chat button that opens the chat bot in a modal or popup:

```html
<!-- Add to your website -->
<button id="chatbot-toggle" style="position: fixed; bottom: 20px; right: 20px; 
       background: #10b981; color: white; border: none; padding: 15px 20px; 
       border-radius: 50px; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
    💬 Need Help?
</button>

<div id="chatbot-modal" style="display: none; position: fixed; bottom: 80px; 
     right: 20px; width: 400px; height: 600px; background: white; 
     border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,0.3); z-index: 1000;">
    <iframe src="path/to/chat-bot/index.html" width="100%" height="100%" 
            frameborder="0"></iframe>
</div>

<script>
document.getElementById('chatbot-toggle').addEventListener('click', function() {
    const modal = document.getElementById('chatbot-modal');
    modal.style.display = modal.style.display === 'none' ? 'block' : 'none';
});
</script>
```

## Configuration

### 1. Add Your OpenAI API Key

Edit `script.js`:

```javascript
const CONFIG = {
    apiKey: 'sk-your-api-key-here',  // Add your OpenAI API key
    useMockResponses: false,  // Set to false for real API
    apiEndpoint: 'https://api.openai.com/v1/chat/completions',
    model: 'gpt-3.5-turbo'  // or 'gpt-4' for better responses
};
```

### 2. Customize the System Message

In `script.js`, modify the system message to match your business:

```javascript
{ 
    role: 'system', 
    content: 'You are a customer support representative for [Your Company Name]. 
              You help customers with [your services/products]. 
              Always be friendly, professional, and solution-oriented.' 
}
```

### 3. Customize Branding

Edit `index.html` to match your brand:
- Change "Customer Support" to your company name
- Update colors in `style.css`
- Add your logo

## Customization Options

### Change Colors

Edit `style.css`:

```css
/* Green accent - change to your brand color */
#10b981  /* Change this to your primary color */

/* Teal accent */
#14b8a6  /* Change this to your secondary color */
```

### Add Company Information

Update the initial message in `index.html`:

```html
<p>Hello! Welcome to [Your Company] customer support. How can I assist you today?</p>
```

### Customize Responses

Edit the `mockResponses` array in `script.js` for demo mode, or modify the system message for real API responses.

## Advanced Features

### 1. Add FAQ Section

Add a FAQ button that shows common questions:

```javascript
// Add to script.js
function showFAQ() {
    const faqs = [
        "How do I track my order?",
        "What is your return policy?",
        "How can I contact support?"
    ];
    // Display FAQs
}
```

### 2. Collect Customer Information

Add form fields to collect:
- Name
- Email
- Order number
- Issue category

### 3. Ticket System Integration

Connect to your ticketing system:

```javascript
async function createTicket(customerMessage) {
    // Send to your ticketing API
    const response = await fetch('your-ticket-api-endpoint', {
        method: 'POST',
        body: JSON.stringify({ message: customerMessage })
    });
}
```

### 4. Analytics

Track chat interactions:

```javascript
function trackEvent(eventName, data) {
    // Send to Google Analytics, Mixpanel, etc.
    gtag('event', eventName, data);
}
```

## Security Considerations

1. **API Key Security**: Never expose your API key in client-side code for production. Use a backend proxy:

```javascript
// Instead of direct API call, use your backend
async function sendToOpenAI(message) {
    const response = await fetch('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message })
    });
    return response.json();
}
```

2. **Rate Limiting**: Implement rate limiting to prevent abuse
3. **Input Validation**: Sanitize user inputs
4. **CORS**: Configure CORS properly if using cross-origin requests

## Testing

1. **Demo Mode**: Test with `useMockResponses: true` first
2. **API Testing**: Test with real API key in development
3. **User Testing**: Get feedback from real users
4. **Performance**: Monitor response times and optimize

## Deployment

### Option 1: Static Hosting
- Upload files to your web server
- Works with any static hosting (Netlify, Vercel, GitHub Pages)

### Option 2: CDN
- Host files on CDN for faster loading
- Use subdomain like `chat.yourdomain.com`

### Option 3: Backend Integration
- Integrate into your existing backend
- Use server-side rendering if needed

## Support

For issues or questions:
- Check the main README.md
- Review the code comments
- Test in demo mode first

## License

Free to use and modify for your business needs.
