const OpenAI = require('openai');

async function answer(question) {
  const client = new OpenAI({
    apiKey: process.env.OPENROUTER_API_KEY,
    baseURL: 'https://openrouter.ai/api/v1',
  });

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL,
    messages: [
      { role: 'system', content: 'Та их сургуулийн сургалтын системийн туслах. Мэдэхгүй мэдээллийг зохиож хэлэхгүй.' },
      { role: 'user', content: question },
    ],
    max_tokens: 500,
  });

  console.log('AI usage:', response.usage);
  return response.choices[0].message.content;
}

module.exports = { answer };