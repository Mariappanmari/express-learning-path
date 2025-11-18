// const fruits = ["Mango","Banana","Apple","Orange","Grapes"]

// console.log("fruit list:",fruits);

//  let removed = fruits.splice(0,4)
//  console.log(`Removed Fruits: ${removed}`);


// console.log("fruit list:",fruits);


const express = require('express');
const app = express();

// ✅ Sample data
let persons = [
  { id: 1, name: 'Subash', age: 26 },
  { id: 2, name: 'Marisan', age: 25 }
];

// ✅ DELETE route using path parameter: Delete a person by ID
app.delete('/persons/:id', (req, res) => {
  const personId = parseInt(req.params.id); // Get person id from the URL path

  // Find the index of the person with this ID
  const personIndex = persons.findIndex(p => p.id === personId);

  // If no person found
  if (personIndex === -1) {
    return res.status(404).send('Person not found');
  }

  // Remove the person from the array
  persons.splice(personIndex, 1);

  // Send success message
  res.send('Person deleted successfully');
  console.log(persons);
  
});

// ✅ Start the server
app.listen(3000, () => {
  console.log('Server started on port 3000');
});



