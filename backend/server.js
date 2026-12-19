const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "MERN CI/CD API is running!"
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

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}