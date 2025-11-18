const express = require('express');
const app = express();

// 🌐 Global middleware — logs every request
app.use((req, res, next) => {
  console.log(`Global: ${req.method} ${req.url}`);
  next(); // Pass control to the next middleware or route
});

// 🔒 Route-specific middleware for /admin path
app.use('/admin', (req, res, next) => {
  console.log("Accessing the admin section...");
  next();
});

// 🧭 Middleware inside a specific GET route
app.get('/dashboard', (req, res) => {
  res.send('Welcome to the dashboard page');
  console.log("Accessing the dashboard section...");
});

// 🚀 Start the server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
