const express = require('express');
const morgan = require('morgan');

const app = express();

// Use third-party middleware
app.use(morgan('dev')); // 'dev' shows colorful logs in console

app.get('/', (req, res) => {
  res.send('Hello from Morgan Example!');
});

app.listen(3000, () => console.log('Server running on port 3000'));
