#!/usr/bin/env node

const axios = require('axios');
const { execSync } = require('child_process');

console.log('🔍 Testing SubspaceMoney Chatbot Setup...\n');

// Test functions
async function testN8nConnection() {
  try {
    console.log('📡 Testing n8n connection...');
    const response = await axios.get('http://localhost:5678', { timeout: 5000 });
    if (response.status === 200) {
      console.log('✅ n8n is running and accessible');
      return true;
    }
  } catch (error) {
    console.log('❌ n8n is not accessible:', error.message);
    return false;
  }
}

async function testN8nWebhook() {
  try {
    console.log('🔗 Testing n8n webhook...');
    const response = await axios.post('http://localhost:5678/webhook/chatbot', {
      message: 'test message',
      chat_id: 'test-chat-id'
    }, { timeout: 10000 });
    
    if (response.status === 200) {
      console.log('✅ n8n webhook is working');
      return true;
    }
  } catch (error) {
    console.log('❌ n8n webhook test failed:', error.message);
    return false;
  }
}

function testDockerServices() {
  try {
    console.log('🐳 Checking Docker services...');
    const output = execSync('docker-compose ps', { encoding: 'utf8' });
    
    if (output.includes('subspacemoney-n8n') && output.includes('subspacemoney-postgres')) {
      console.log('✅ Docker services are running');
      return true;
    } else {
      console.log('❌ Some Docker services are not running');
      return false;
    }
  } catch (error) {
    console.log('❌ Docker services check failed:', error.message);
    return false;
  }
}

function testNodeModules() {
  try {
    console.log('📦 Checking Node.js dependencies...');
    const packageJson = require('./package.json');
    const fs = require('fs');
    
    if (fs.existsSync('./node_modules')) {
      console.log('✅ Node modules are installed');
      return true;
    } else {
      console.log('❌ Node modules are not installed');
      return false;
    }
  } catch (error) {
    console.log('❌ Node modules check failed:', error.message);
    return false;
  }
}

// Main test function
async function runTests() {
  console.log('🚀 Starting system tests...\n');
  
  const results = {
    docker: testDockerServices(),
    n8n: await testN8nConnection(),
    webhook: await testN8nWebhook(),
    nodeModules: testNodeModules()
  };
  
  console.log('\n📊 Test Results:');
  console.log('================');
  console.log(`Docker Services: ${results.docker ? '✅' : '❌'}`);
  console.log(`n8n Connection: ${results.n8n ? '✅' : '❌'}`);
  console.log(`Webhook Test: ${results.webhook ? '✅' : '❌'}`);
  console.log(`Node Modules: ${results.nodeModules ? '✅' : '❌'}`);
  
  const allPassed = Object.values(results).every(result => result);
  
  if (allPassed) {
    console.log('\n🎉 All tests passed! Your chatbot is ready to use.');
    console.log('\n🌐 Access URLs:');
    console.log('   Frontend: http://localhost:3000');
    console.log('   n8n Backend: http://localhost:5678');
    console.log('   n8n Login: admin / admin123');
  } else {
    console.log('\n⚠️  Some tests failed. Please check the setup.');
    console.log('\n🔧 Troubleshooting:');
    if (!results.docker) console.log('   - Run: docker-compose up -d');
    if (!results.n8n) console.log('   - Check if n8n container is running');
    if (!results.webhook) console.log('   - Import and activate the n8n workflow');
    if (!results.nodeModules) console.log('   - Run: npm install');
  }
  
  console.log('\n📚 For more help, check the README.md file');
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { runTests };
