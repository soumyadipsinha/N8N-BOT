// Simple test script to check n8n connectivity
console.log('🔍 Testing n8n connectivity...\n');

async function testN8n() {
  try {
    console.log('📡 Testing n8n connection...');
    
    // Test basic connection
    const response = await fetch('http://localhost:5678', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    if (response.ok) {
      console.log('✅ n8n is running and accessible');
      
      // Test webhook endpoint
      console.log('🔗 Testing webhook endpoint...');
      const webhookResponse = await fetch('http://localhost:5678/webhook/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: 'test message',
          chat_id: 'test-chat-id'
        })
      });
      
      if (webhookResponse.ok) {
        const result = await webhookResponse.json();
        console.log('✅ Webhook is working:', result);
      } else {
        console.log('❌ Webhook test failed:', webhookResponse.status, webhookResponse.statusText);
      }
      
    } else {
      console.log('❌ n8n responded with status:', response.status);
    }
    
  } catch (error) {
    console.log('❌ n8n connection failed:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure Docker is running');
    console.log('2. Run: docker-compose up -d');
    console.log('3. Wait for n8n to start (check: docker-compose logs n8n)');
    console.log('4. Open http://localhost:5678 in browser');
    console.log('5. Login with admin/admin123');
    console.log('6. Import the chatbot workflow');
  }
}

// Run the test
testN8n();
