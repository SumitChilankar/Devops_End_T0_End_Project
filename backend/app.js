const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello from DevOps Backend 🚀');
});

app.get('/api/data', (req, res) => {
  res.json({ message: 'This is backend data' });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});