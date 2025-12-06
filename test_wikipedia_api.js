// Test script untuk Wikipedia API
const axios = require('axios');

const API_BASE = 'http://localhost:3333';

async function testWikipediaAPI() {
    console.log('🔧 Testing Wikipedia API - Fixed Version');
    console.log('=====================================\n');

    // Test 1: Random Article
    console.log('1️⃣ Testing Random Article...');
    try {
        const response = await axios.get(`${API_BASE}/wikipedia/random`, { timeout: 15000 });
        if (response.data.success) {
            console.log('✅ Random Article Success!');
            console.log(`   Title: ${response.data.data.title}`);
            console.log(`   Extract: ${response.data.data.extract?.substring(0, 100)}...`);
        } else {
            console.log('❌ Random Article Failed:', response.data.message);
        }
    } catch (error) {
        console.log('❌ Random Article Error:', error.message);
        if (error.code === 'ECONNREFUSED') {
            console.log('   🚨 Server tidak berjalan! Jalankan: cd server_adonis && npm run dev');
            return;
        }
    }
    console.log('');

    // Test 2: Article Summary
    console.log('2️⃣ Testing Article Summary...');
    try {
        const response = await axios.get(`${API_BASE}/wikipedia/summary`, {
            params: { title: 'Technology' },
            timeout: 15000
        });
        if (response.data.success) {
            console.log('✅ Article Summary Success!');
            console.log(`   Title: ${response.data.data.title}`);
            console.log(`   Description: ${response.data.data.description}`);
        } else {
            console.log('❌ Article Summary Failed:', response.data.message);
        }
    } catch (error) {
        console.log('❌ Article Summary Error:', error.message);
    }
    console.log('');

    // Test 3: Search
    console.log('3️⃣ Testing Search...');
    try {
        const response = await axios.get(`${API_BASE}/wikipedia/search`, {
            params: { query: 'artificial intelligence', limit: 3 },
            timeout: 15000
        });
        if (response.data.success) {
            console.log('✅ Search Success!');
            console.log(`   Found ${response.data.data.results?.length || 0} results`);
            response.data.data.results?.forEach((result, index) => {
                console.log(`   ${index + 1}. ${result.title}`);
            });
        } else {
            console.log('❌ Search Failed:', response.data.message);
        }
    } catch (error) {
        console.log('❌ Search Error:', error.message);
    }
    console.log('');

    // Test 4: Public API
    console.log('4️⃣ Testing Public API...');
    try {
        const response = await axios.get(`${API_BASE}/api/wikipedia`, {
            params: { title: 'Machine Learning' },
            timeout: 15000
        });
        if (response.data.success) {
            console.log('✅ Public API Success!');
            console.log(`   Title: ${response.data.data.title}`);
        } else {
            console.log('❌ Public API Failed:', response.data.message);
        }
    } catch (error) {
        console.log('❌ Public API Error:', error.message);
    }

    console.log('\n🎉 Test completed!');
    console.log('\n📝 Cara menggunakan:');
    console.log('1. Pastikan server berjalan: cd server_adonis && npm run dev');
    console.log('2. Buka browser dan akses: http://localhost:5173');
    console.log('3. Test manual dengan file: test_wikipedia_fix.html');
}

// Jalankan test
testWikipediaAPI().catch(console.error);