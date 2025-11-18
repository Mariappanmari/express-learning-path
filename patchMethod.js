const express = require('express');
const app = express();

// ✅ Middleware to parse JSON bodies
app.use(express.json());

// ✅ Sample data
let users = [
  { id: 1, name: 'Ganesh', age: 30 },
  { id: 2, name: 'Prabakar', age: 25 }
];

// ✅ PATCH route to update user details
app.patch('/users', (req, res) => {
  const { id, name, age } = req.body; // Get id, name, and age from request body

  // Check if ID is provided
  if (!id) {
    return res.status(400).json({ message: 'User id is required in the body' });
  }

  // Find the user by ID
  const user = users.find(u => u.id === id);

  // If user not found
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  // Update name or age if provided
  if (name) user.name = name;
  if (age) user.age = age;

  // Send response
  res.json({
    message: 'User updated successfully',
    user: user
  });
    console.log(users);
});

// ✅ Start the server
app.listen(3000, () => {
  console.log('Server started on port 3000');
});
