const express = require('express');
const morgan = require('morgan');
const app = express();

const userRouter = express.Router();

// 🧭 Global middleware for all requests
app.use((req, res, next) => {
  console.log(`Normal middleware for all requests`);
  console.log(`Sorry, I think I'm in the middle of all requests manichiduuu!!`);
  next(); // ✅ continue to next middleware
});

// 🧩 Use Morgan globally (for all routes)
app.use(morgan('dev'));

// 🧩 Router-level middleware for all /user routes
userRouter.use((req, res, next) => {
  console.log(`Router-level Middleware for User routes`);
  next();
});

// ⚙️ Routes inside the userRouter
userRouter.post('/login', (req, res) => {
  console.log(`Login successful Mariappan!!!!`);
  res.send(`Login successful Mariappan!!!!`);
});

userRouter.get('/profile', (req, res) => {
  console.log(`Welcome Mari! This is your profile page`);
  res.send(`Welcome Mari! This is your profile page`);
});

userRouter.get('/settings', (req, res) => {
  console.log(`You can change your theme as you wish`);
  res.send(`You can change your theme as you wish`);
});

// 🔗 Mount the user router
app.use('/user', userRouter);

// 🏠 Home route
app.get('/', (req, res) => {
  console.log(`This is not a Router Middleware`);
  res.send(`This is not a Router Middleware`);
});

// 🚀 Start server
app.listen(3000, () => {
  console.log('Server started on port 3000');
});
