const express = require('express');
const app = express();

// 🧭 Create a router for /admin routes
const adminRouter = express.Router();

// 🛡️ Router-level middleware: runs for every request to /admin/*
adminRouter.use((req, res, next) => {
  console.log(`Admin Middleware: ${req.method} ${req.url}`);
  next();
});

// 🧩 Admin dashboard route
adminRouter.get('/dashboard', (req, res) => {
  res.send('Welcome to the Admin Dashboard');
  console.log('Welcome to the Admin Dashboard');
  
});

// ⚙️ Admin settings route
adminRouter.get('/settings', (req, res) => {
  res.send('Welcome to Admin Settings');
   console.log('Welcome to the Admin Settings');
});

// 🔗 Mount the adminRouter on /admin
app.use('/admin', adminRouter);

// 🏠 Home route
app.get('/', (req, res) => {
  res.send('Home Page');
  console.log(`Home Page Not an middleware`);
  
});

// 🚀 Start the server
app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
