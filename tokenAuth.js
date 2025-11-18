const express = require('express');
const jwt = require('jsonwebtoken');  // ✅ Correct import

const app = express();
const port = 3000;
const SECRET_KEY = 'auth';  // ✅ Fixed assignment

app.use(express.json());

// 🛡️ Middleware to check token
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Extract token from header

  if (!token) {
    return res.status(401).json({ error: 'Token missing or unauthorized' });
  }

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next(); // Move to next route handler
  });
}

// 🔒 Protected route
app.get('/protected', authenticateToken, (req, res) => {
  res.send(`Hello ${req.user?.name || 'User'}, welcome to the protected route!`);
});

// 🚀 Start server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
