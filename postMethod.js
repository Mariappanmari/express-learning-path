const express = require('express');
const app = express();

// ✅ Middleware to parse JSON bodies
app.use(express.json());

// Sample data
let users = [];


// ✅ POST route to add a new user
app.post('/users', (req, res) => {
  const newUser = req.body; // Data sent in request body

  // Check if both name and age are provided
  if (!newUser.name || !newUser.age) {
    return res.status(400).json({ error: 'Name and age are required' });
  }

  // Add new user to array with unique ID
  newUser.id = users.length + 1;
  users.push(newUser);

  console.log("usersusersusers", users);


  // Send success response
  res.status(201).json({
    NewUser: newUser,
    Message: 'User added successfully',
    AllUser: users
  });
});

// ✅ Start the server
app.listen(3000, () => {
  console.log('Server started on port 3000');
});

