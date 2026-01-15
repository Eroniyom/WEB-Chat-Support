// DOM Elements
const chatArea = document.getElementById('chatArea');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const initialTime = document.getElementById('initialTime');

// Set initial time
initialTime.textContent = getCurrentTime();

// Configuration
const CONFIG = {
    apiKey: '', // Add your OpenAI API key here
    useMockResponses: true, // Set to true for demo mode
    apiEndpoint: 'https://api.openai.com/v1/chat/completions',
    model: 'gpt-3.5-turbo'
};

// Mock responses for demo mode (Customer Support focused)
const mockResponses = [
    "Thank you for contacting us! I'd be happy to help you with that issue.",
    "I understand your concern. Let me help you resolve this. Can you provide more details?",
    "I'm here to assist you. Let me look into this for you right away.",
    "Thank you for reaching out. I can definitely help you with that. What specific information do you need?",
    "I appreciate you contacting customer support. Let me guide you through this step by step.",
    "I understand the issue you're experiencing. Here's how we can resolve it...",
    "Thank you for your patience. I'm working on finding the best solution for you.",
    "I'm here to help! Could you provide a bit more information so I can assist you better?"
];

// Get current time in HH:MM AM/PM format
function getCurrentTime() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    return `${hours}:${minutesStr} ${ampm}`;
}

// Add message to chat
function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'assistant-message'}`;
    
    if (!isUser) {
        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" fill="#10b981"/>
                <path d="M12 8V12M12 16H12.01" stroke="white" stroke-width="2" stroke-linecap="round"/>
            </svg>
        `;
        messageDiv.appendChild(avatar);
    }
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    const p = document.createElement('p');
    p.textContent = content;
    bubble.appendChild(p);
    messageContent.appendChild(bubble);
    
    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = getCurrentTime();
    messageContent.appendChild(time);
    
    messageDiv.appendChild(messageContent);
    chatArea.appendChild(messageDiv);
    
    // Scroll to bottom
    chatArea.scrollTop = chatArea.scrollHeight;
}

// Show typing indicator
function showTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message assistant-message';
    messageDiv.id = 'typingIndicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2" fill="#10b981"/>
            <path d="M12 8V12M12 16H12.01" stroke="white" stroke-width="2" stroke-linecap="round"/>
        </svg>
    `;
    messageDiv.appendChild(avatar);
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    messageContent.appendChild(bubble);
    
    messageDiv.appendChild(messageContent);
    chatArea.appendChild(messageDiv);
    chatArea.scrollTop = chatArea.scrollHeight;
}

// Remove typing indicator
function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Get mock response (Customer Support focused)
function getMockResponse(userMessage) {
    // Simple keyword-based responses for customer support
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! Thank you for contacting customer support. How can I assist you today?";
    } else if (lowerMessage.includes('refund') || lowerMessage.includes('return') || lowerMessage.includes('money back')) {
        return "I understand you'd like to process a refund. Let me help you with that. Can you provide your order number?";
    } else if (lowerMessage.includes('order') || lowerMessage.includes('purchase') || lowerMessage.includes('buy')) {
        return "I can help you with your order. Could you please provide your order number or email address?";
    } else if (lowerMessage.includes('problem') || lowerMessage.includes('issue') || lowerMessage.includes('error') || lowerMessage.includes('bug')) {
        return "I'm sorry to hear you're experiencing an issue. Let me help you resolve this. Can you describe the problem in more detail?";
    } else if (lowerMessage.includes('password') || lowerMessage.includes('login') || lowerMessage.includes('account')) {
        return "I can help you with your account. For security reasons, I'll need to verify some information. Can you provide your email address?";
    } else if (lowerMessage.includes('shipping') || lowerMessage.includes('delivery') || lowerMessage.includes('track')) {
        return "I can help you with shipping information. Please provide your order number and I'll check the status for you.";
    } else if (lowerMessage.includes('thanks') || lowerMessage.includes('thank')) {
        return "You're welcome! Is there anything else I can help you with today?";
    } else if (lowerMessage.includes('cancel') || lowerMessage.includes('delete')) {
        return "I understand you'd like to cancel. Let me help you with that. Can you provide your order or account details?";
    } else if (lowerMessage.includes('how') || lowerMessage.includes('what')) {
        return "I'm here to help! Could you provide more details about what you need assistance with?";
    } else {
        // If no specific keyword matches, check if message is too vague or unusual
        // Show demo message if message is too short, too long, or contains unusual characters
        const isUnusualMessage = userMessage.length < 3 || 
                                 userMessage.length > 200 || 
                                 /[^a-zA-Z0-9\s.,!?'-]/.test(userMessage) ||
                                 lowerMessage.split(' ').length < 2;
        
        if (isUnusualMessage || Math.random() < 0.4) {
            return "This is just a demo script, what did you expect, direct integration into the site xD";
        }
        // Random response from mock responses
        return mockResponses[Math.floor(Math.random() * mockResponses.length)];
    }
}

// Send message to OpenAI API
async function sendToOpenAI(message) {
    if (!CONFIG.apiKey) {
        throw new Error('API key not found');
    }

    try {
        const response = await fetch(CONFIG.apiEndpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${CONFIG.apiKey}`
            },
            body: JSON.stringify({
                model: CONFIG.model,
                messages: [
                    { role: 'system', content: 'You are a professional customer support representative. You are friendly, helpful, and solution-oriented. Your goal is to assist customers with their questions, issues, and requests. Always be polite, patient, and try to resolve issues efficiently. If you cannot resolve an issue, offer to escalate it to a human agent. You can speak English and other languages.' },
                    { role: 'user', content: message }
                ],
                max_tokens: 500,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('OpenAI API error:', error);
        throw error;
    }
}

// Handle message send
async function handleSendMessage() {
    const message = messageInput.value.trim();
    
    if (!message) {
        return;
    }
    
    // Disable input and button
    messageInput.disabled = true;
    sendButton.disabled = true;
    
    // Add user message
    addMessage(message, true);
    messageInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    try {
        let response;
        
        if (CONFIG.useMockResponses || !CONFIG.apiKey) {
            // Use mock response with delay
            await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
            response = getMockResponse(message);
        } else {
            // Use real API
            response = await sendToOpenAI(message);
        }
        
        // Remove typing indicator
        removeTypingIndicator();
        
        // Add assistant response
        addMessage(response, false);
    } catch (error) {
        removeTypingIndicator();
        addMessage('I apologize, but I encountered an error. Please try again, or contact our support team directly if the issue persists.', false);
        console.error('Error:', error);
    } finally {
        // Re-enable input and button
        messageInput.disabled = false;
        sendButton.disabled = false;
        messageInput.focus();
    }
}

// Quick Options functionality
const quickOptions = document.getElementById('quickOptions');
const quickOptionButtons = document.querySelectorAll('.quick-option-btn');

// Hide quick options when user sends a message
function hideQuickOptions() {
    quickOptions.classList.add('hidden');
}

// Show quick options (can be called when needed)
function showQuickOptions() {
    quickOptions.classList.remove('hidden');
}

// Handle quick option button clicks
quickOptionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const message = button.getAttribute('data-message');
        if (message) {
            // Set the message in input
            messageInput.value = message;
            // Hide quick options
            hideQuickOptions();
            // Send the message
            handleSendMessage();
        }
    });
});

// Hide quick options when user starts typing
messageInput.addEventListener('input', () => {
    if (messageInput.value.trim().length > 0) {
        hideQuickOptions();
    }
});

// Event Listeners
sendButton.addEventListener('click', () => {
    hideQuickOptions();
    handleSendMessage();
});

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        hideQuickOptions();
        handleSendMessage();
    }
});

// Focus input on load
messageInput.focus();

// Auto-resize input (optional enhancement)
messageInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
});
