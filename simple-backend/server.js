const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5678;

// Middleware
app.use(cors());
app.use(express.json());

// Simple chatbot logic
function generateBotResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
    return 'Hello! Welcome to SubspaceMoney. How can I help you today?';
  } else if (lowerMessage.includes('help')) {
    return 'I can help you with:\n- Account information\n- Transaction history\n- Support requests\n- General queries\n\nWhat would you like to know?';
  } else if (lowerMessage.includes('account')) {
    return 'Your account is currently active and secure. Is there something specific about your account you\'d like to know?';
  } else if (lowerMessage.includes('transaction')) {
    return 'I can help you with transaction information. Please specify what type of transaction details you need.';
  } else if (lowerMessage.includes('support')) {
    return 'For support, you can:\n1. Check our FAQ section\n2. Contact our support team\n3. Submit a ticket\n\nHow can I assist you further?';
  } else {
    return `I understand you said: "${message}". Could you please rephrase or ask something more specific? I'm here to help!`;
  }
}

// Chatbot webhook endpoint
app.post('/webhook/chatbot', (req, res) => {
  try {
    const { message, chat_id } = req.body;
    
    if (!message || !chat_id) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: message and chat_id'
      });
    }
    
    // Generate bot response
    const botResponse = generateBotResponse(message);
    
    // Simulate processing time
    setTimeout(() => {
      res.json({
        success: true,
        message: 'Message processed successfully',
        bot_response: botResponse,
        chat_id: chat_id,
        timestamp: new Date().toISOString()
      });
    }, 1000);
    
  } catch (error) {
    console.error('Error processing message:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'SubspaceMoney Chatbot Backend',
    version: '1.0.0',
    endpoints: {
      webhook: '/webhook/chatbot',
      health: '/health'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Chatbot backend running on http://localhost:${PORT}`);
  console.log(`📡 Webhook endpoint: http://localhost:${PORT}/webhook/chatbot`);
  console.log(`💚 Health check: http://localhost:${PORT}/health`);
});

module.exports = app;
