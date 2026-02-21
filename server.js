import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/search', async (req, res) => {
  try {
    const response = await fetch('https://api.flim.ai/2.0.0/search', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'accept-language': 'en-US,en;q=0.9,ko;q=0.8',
        'content-type': 'application/json',
        'feature-flag': 'blockVisitors',
        'origin': 'https://app.flim.ai',
        'referer': 'https://app.flim.ai/',
        'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36'
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Proxy server running on http://0.0.0.0:${PORT}`);
  console.log(`Access from other devices using your local IP address`);
});
