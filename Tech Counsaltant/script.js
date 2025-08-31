// Chatbot functionality with webhook integration
let chatbotOpen = false;

// Webhook URL for sending user messages
const WEBHOOK_URL = 'https://omar453.app.n8n.cloud/webhook/48475429-796d-4182-a8e0-327f15d1dae9';


// Initialize chatbot
document.addEventListener('DOMContentLoaded', function() {
    // Add enter key listener for chatbot input
    const chatInput = document.getElementById('chatbot-input-field');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});

// Smooth scrolling for navigation
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Chatbot toggle functionality
function toggleChatbot() {
    const chatbotContainer = document.getElementById('chatbot-container');
    chatbotOpen = !chatbotOpen;
    
    if (chatbotOpen) {
        chatbotContainer.classList.add('active');
        document.getElementById('chatbot-input-field').focus();
    } else {
        chatbotContainer.classList.remove('active');
    }
}

function openChatbot() {
    const chatbotContainer = document.getElementById('chatbot-container');
    chatbotOpen = true;
    chatbotContainer.classList.add('active');
    document.getElementById('chatbot-input-field').focus();
}

function closeChatbot() {
    const chatbotContainer = document.getElementById('chatbot-container');
    chatbotOpen = false;
    chatbotContainer.classList.remove('active');
}

// Send message functionality with webhook integration
function sendMessage() {
    const inputField = document.getElementById('chatbot-input-field');
    const message = inputField.value.trim();
    
    if (message === '') return;
    
    // Add user message to chat
    addMessageToChat(message, 'user');
    inputField.value = '';
    
    // Send message to webhook
    sendMessageToWebhook(message);
}

// Send user message to webhook and handle response
async function sendMessageToWebhook(userMessage) {
    const messageData = {
        timestamp: new Date().toISOString(),
        message: userMessage,
        source: 'Website Chatbot',
        consultant: 'Omar Hassan',
        type: 'user_inquiry',
        userAgent: navigator.userAgent,
        url: window.location.href
    };
    
    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(messageData)
        });
        
        if (response.ok) {
            console.log('Message sent successfully to webhook');
            console.log('Response status:', response.status);
            console.log('Response headers:', response.headers);
            
            // Check if response has content before parsing
            const contentType = response.headers.get('content-type');
            console.log('Content-Type:', contentType);
            
            if (contentType && contentType.includes('application/json')) {
                try {
                    const responseData = await response.json();
                    console.log('Webhook response data:', responseData);
                    
                    // Display bot response if webhook returns one
                    if (responseData && responseData.reply) {
                        console.log('Found reply field:', responseData.reply);
                        setTimeout(() => {
                            addMessageToChat(responseData.reply, 'bot');
                        }, 500);
                    } else if (responseData && responseData.message) {
                        console.log('Found message field:', responseData.message);
                        setTimeout(() => {
                            addMessageToChat(responseData.message, 'bot');
                        }, 500);
                    } else {
                        console.log('No reply or message field found in response');
                        console.log('Available fields:', Object.keys(responseData || {}));
                    }
                } catch (jsonError) {
                    console.error('Error parsing webhook response:', jsonError);
                    // Webhook responded but with invalid JSON
                }
            } else {
                // Webhook responded but not with JSON - handle as plain text
                console.log('Webhook responded without JSON content');
                const responseText = await response.text();
                console.log('Response text:', responseText);
                
                // Display the text response as bot message
                if (responseText && responseText.trim()) {
                    setTimeout(() => {
                        addMessageToChat(responseText.trim(), 'bot');
                    }, 500);
                }
            }
        } else {
            console.error('Failed to send message to webhook');
            // Optional: Show error message to user
            setTimeout(() => {
                addMessageToChat('Sorry, there was an issue processing your message. Please try again or contact Omar directly.', 'bot');
            }, 500);
        }
    } catch (error) {
        console.error('Error sending message to webhook:', error);
        // Show connection error to user
        setTimeout(() => {
            addMessageToChat('Connection error. Please check your internet connection and try again.', 'bot');
        }, 500);
    }
}

// Add message to chat interface
function addMessageToChat(message, sender) {
    const messagesContainer = document.getElementById('chatbot-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = message;
    
    messageDiv.appendChild(messageContent);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Smooth scrolling for all anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Handle navigation clicks
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
        }
    });
    
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe service cards and other elements
    const animatedElements = document.querySelectorAll('.service-card, .stat, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
