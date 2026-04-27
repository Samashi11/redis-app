const express = require('express');
const redis = require('redis');

const app = express();
const PORT = 3000;

const client = redis.createClient({
  url: 'redis://redis:6379'
});

client.connect();

app.get('/', async (req, res) => {
  let count = await client.get('counter');

  if (!count) {
    count = 0;
  }

  count++;

  await client.set('counter', count);

  res.send(`Jumlah kunjungan: ${count}`);
});

app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});
