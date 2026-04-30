const express = require("express");
const cors = require("cors");

const app = express();

// middleware
app.use(
  cors({
    origin: "http://localhost:5173", // allow only this origin
  })
);

app.use(express.json());

// route
app.post("/submit", (req, res) => {
  console.log("Received data:", req.body);
  res.json({ message: "Data received successfully" });
});

// server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});