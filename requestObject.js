 const express = require('express');
 const app = express();

 app.get('/home/:id', (req, res) => {
    console.log("Request",req);
    console.log("Methods: ",req.method);
    console.log("URL: ", req.url);
    console.log("Paramter: ", req.params);
    console.log("Query: ", req.query);

    res.send(`Your Entered Parameter is, ${req.params.id}`);

    
 })


 
// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});