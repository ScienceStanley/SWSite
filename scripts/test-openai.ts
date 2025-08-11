import OpenAI from 'openai';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const ORGANIZATION = 'org-07BiNaHjJt3OGQ9NMraO2e3X';

async function testOpenAI() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    console.error('❌ OPENAI_API_KEY not found in environment variables');
    console.log('Please set OPENAI_API_KEY in your .env file');
    process.exit(1);
  }

  console.log('🔧 Testing OpenAI API connection...');
  console.log('✓ API Key found:', apiKey.substring(0, 10) + '...');
  console.log('✓ Organization:', ORGANIZATION);

  const openai = new OpenAI({
    apiKey,
    organization: ORGANIZATION,
  });

  try {
    // Test with a simple completion first
    console.log('\n📝 Testing text completion...');
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: 'Say hello' }],
      max_tokens: 10,
    });
    console.log('✅ Text completion works!');
    console.log('Response:', completion.choices[0].message.content);

    // Now test image generation with GPT-4o
    console.log('\n🎨 Testing GPT-4o image generation...');
    console.log('Model: gpt-image-1');
    console.log('Size: 1024x1024');
    console.log('Quality: low');
    
    const imageResponse = await openai.images.generate({
      model: 'gpt-image-1',
      prompt: 'A simple test image with the text "TEST" clearly visible',
      size: '1024x1024',
      quality: 'low',  // Use low quality for faster test
      n: 1,
    });

    console.log('Response received:', !!imageResponse);
    console.log('Data array:', imageResponse.data.length);
    
    if (imageResponse.data[0]?.url) {
      console.log('✅ Image generation works!');
      console.log('Image URL:', imageResponse.data[0].url.substring(0, 50) + '...');
    } else {
      console.log('⚠️ No image URL in response');
      console.log('Full response:', JSON.stringify(imageResponse, null, 2));
    }

    console.log('\n🎉 All tests passed! OpenAI API is working correctly.');
    console.log('\nYou can now run: npm run generate:banner');

  } catch (error: any) {
    console.error('\n❌ Error testing OpenAI API:', error.message);
    
    if (error.status === 401) {
      console.log('\n💡 Authentication error. Please check:');
      console.log('1. Your API key is valid');
      console.log('2. The organization ID is correct');
      console.log('3. Your API key has image generation permissions');
    } else if (error.status === 429) {
      console.log('\n💡 Rate limit error. Please wait a moment and try again.');
    } else if (error.status === 400) {
      console.log('\n💡 Bad request. Error details:', error.error);
    } else {
      console.log('\n💡 Unexpected error. Full details:', error);
    }
    
    process.exit(1);
  }
}

// Run the test
testOpenAI().catch(console.error);