const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to our E-commerce Application"
  });
});

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Sudhir" },
    { id: 2, name: "Rahul" }
  ]);
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});
app.get("/api/products", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Laptop",
      price: 50000
    },
    {
      id: 3,
      name: "Monitor",
      price: 10000
    },
    {
      id: 4,
      name: "Mouse",
      price: 800
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000
    }
  ]);
});
module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}