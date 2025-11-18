const express = require('express');
const app = express();

// Sample product data
let products = [
  { id: 1, name: "Laptop", category: "electronics", price: 1000 },
  { id: 2, name: "Phone", category: "electronics", price: 500 },
  { id: 3, name: "Shoes", category: "fashion", price: 100 },
  { id: 4, name: "Watch", category: "fashion", price: 250 }
];

//GET all products

app.get('/', (req, res) => {

    return res.status(200).json(products);
})

// ✅ GET all products by category using query parameter
app.get('/products', (req, res) => {
  const category = req.query.category; // Get category from query parameter

  // If category is missing
  if (!category) {

    return res.status(400).json({ error: 'Category query parameter is required' });
  }

  // Filter products based on category
  const filteredProducts = products.filter(p => p.category === category);

  // If no matching products found
  if (filteredProducts.length === 0) {
    return res.status(404).json({ error: 'No products found in this category' });
  }

  // Send matching products as JSON
  res.json(filteredProducts);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

//----------------------------------------------------------------------------------------------------------

// ✅ GET product by ID using path parameter 
app.get('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id); // Get product ID from path parameter
  const product = products.find(p => p.id === productId);

  // If product not found
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  // Return the found product
  res.json(product);
});
