 const express = require('express');
 const app = express();

 //route with path param
app.get('/home/:id', (req,res) => {
  const homeid = req.params.id;
  res.send(`Your ID based on your Parameter is ${homeid}`);
  console.log(`Hey you are in the Home page choosed ID is ${homeid}`);
  
})

//route with query param
app.get('/home', (req, res) => {
  const queryparam = req.query.q;
  res.send(`You gave the query parameter as ${queryparam}`);
  console.log(`Hello! You searched the param as ${queryparam}`);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
