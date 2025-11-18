const express = require("express");
const basicAuth = require("express-basic-auth");

const app = express();

// 🧠 Apply Basic Authentication middleware
app.use(
  basicAuth({
    users: { admin: "1234", mari: "5678" }, // username-password pairs
    unauthorizedResponse: "❌ Unauthorized access. Please provide valid credentials.",
  })
);

// 🔐 Protected route
app.get("/protected", (req, res) => {
  res.send(`✅ You are authenticated! Welcome, ${req.auth.user}`);
});

// 🚀 Start server
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
