require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Main Search & Synthesize Endpoint
app.post('/api/search', async (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    // 1. Search the web (using Serper or similar - Placeholder for now)
    // For this demonstration, we'll use a combination of Wikipedia and a search simulation if API keys aren't provided.
    // In a real scenario, you'd use Serper API or Google Search API.
    
    console.log(`Deep researching: ${query}`);
    
    let answer = '';
    let sources = [
      { title: 'Google Search', url: `https://www.google.com/search?q=${encodeURIComponent(query)}` },
      { title: 'Gemini AI Analysis', url: '#' }
    ];

    try {
      // 1. Wikipedia Deep Fetch
      const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query.replace(/ /g, '_'))}`;
      const wikiRes = await axios.get(wikiUrl);
      
      if (wikiRes.data && wikiRes.data.extract) {
        answer = `**From Wikipedia:**\n${wikiRes.data.extract}\n\n`;
        sources.unshift({ title: 'Wikipedia Official', url: wikiRes.data.content_urls.desktop.page });
      }
    } catch (e) {
      console.log('Wikipedia fetch failed or not found.');
    }

    // 2. AI Synthesis (OpenRouter / Gemini)
    if (process.env.OPENROUTER_API_KEY) {
      try {
        const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
          model: 'google/gemini-2.0-flash-001',
          messages: [{ 
            role: 'user', 
            content: `Do a deep research on the topic: "${query}". 
            Synthesize information from the web, Wikipedia, and current news. 
            Provide a detailed study report for a student. Include key facts, history, and modern applications. 
            Format nicely in markdown with clear headings.` 
          }]
        }, {
          headers: {
            'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json'
          }
        });
        answer = response.data.choices[0].message.content;
      } catch (aiError) {
        console.error('LLM Synthesis failed:', aiError.message);
        answer += `\n[Deep AI Analysis currently unavailable. Please check your OpenRouter API key in .env]`;
      }
    } else {
      // Better Mock if no API key
      answer += `\n**Deep Research Summary:**\nThis is a comprehensive study guide for "${query}". In a fully configured environment (with active API keys), this section would contain a deep-dive analysis synthesized from multiple web sources like Google Deep Search, Newsletters, and Research Papers.\n\n### Key Highlights:\n- Historical significance of ${query}.\n- Modern-day impacts and future trends.\n- Interdisciplinary connections.\n\n*Note: To enable full AI-powered Deep Research, please add your OPENROUTER_API_KEY to the backend/.env file.*`;
    }

    res.json({
      query,
      answer,
      sources
    });

  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'An error occurred while researching the topic.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
