const express = require('express');
const axios = require('axios');

const app = express();
const port = 3000;

app.use(express.json());

app.get('/alldl', async (req, res) => {
  try {
    const url = req.query.url;
    if (!url) return res.status(400).json({ error: 'Missing url query parameter' });

    const response = await axios.get(`https://nayan-video-downloader.vercel.app/alldown?url=${encodeURIComponent(url)}`);
    const data = response.data?.data;

    if (!data) {
      return res.status(404).json({ error: 'No video data found' });
    }

    const videos = {
      title: data.title || null,
      thumbnail: data.thumbnail || null,
      low: data.low || null,
      high: data.high || null
    };

    res.json({ videos });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch video data', details: error.message });
  }
});

app.listen(port, () => {
  console.log(`Alldl API is running at http://localhost:${port}`);
});
