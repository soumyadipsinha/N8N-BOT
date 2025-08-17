// Test script for simple backend
console.log('🧪 Testing Simple Backend...\n');

async function testBackend() {
  try {
    console.log('📡 Testing backend connection...');
    
    // Test basic connection
    const response = await fetch('http://localhost:5678', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Backend is running:', data.message);
      
      // Test webhook endpoint
      console.log('🔗 Testing webhook endpoint...');
      const webhookResponse = await fetch('http://localhost:5678/webhook/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: 'hello',
          chat_id: 'test-chat-id'
        })
      });
      
      if (webhookResponse.ok) {
        const result = await webhookResponse.json();
        console.log('✅ Webhook is working:', result.bot_response);
        console.log('✅ Chat ID received:', result.chat_id);
        console.log('✅ Timestamp:', result.timestamp);
      } else {
        console.log('❌ Webhook test failed:', webhookResponse.status);
      }
      
      // Test health endpoint
      console.log('💚 Testing health endpoint...');
      const healthResponse = await fetch('http://localhost:5678/health');
      if (healthResponse.ok) {
        const health = await healthResponse.json();
        console.log('✅ Health check passed:', health.status);
      }
      
    } else {
      console.log('❌ Backend responded with status:', response.status);
    }
    
  } catch (error) {
    console.log('❌ Backend connection failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure you\'re in the simple-backend folder');
    console.log('2. Run: npm install');
    console.log('3. Run: npm start');
    console.log('4. Wait for server to start');
    console.log('5. Check if port 5678 is free');
  }
}

// Run the test
testBackend();
