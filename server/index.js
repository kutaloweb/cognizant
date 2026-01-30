import express from 'express';

const app = express();
const PORT = 3001;
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

app.use(express.json({ limit: '1mb' }));

// Allow local development origin
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  return next();
});

app.post('/api/chat', async (req, res) => {
  const { prompt, apiKey, conversationHistory = [] } = req.body ?? {};

  if (!apiKey) {
    return res.status(400).json({ error: 'API key is required' });
  }

  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  const messages = [
    ...conversationHistory.map((msg) => ({
      role: msg.role,
      content: msg.content,
    })),
    { role: 'user', content: prompt.trim() },
  ];

  try {
    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages,
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage =
        errorData.error?.message || `API request failed with status ${response.status}`;
      return res.status(response.status).json({ error: errorMessage });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return res.status(502).json({ error: 'No response content received from the API' });
    }

    return res.json({ content });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'An unexpected server error occurred';
    return res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`API proxy running at http://localhost:${PORT}`);
});
