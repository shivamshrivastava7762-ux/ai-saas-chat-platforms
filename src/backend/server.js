const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Backend Running Successfully",
  });
});

// Dashboard Stats API
app.get("/api/stats", (req, res) => {
  res.json({
    tickets: 1200,
    satisfaction: "98%",
    automation: "24/7",
  });
});

// Customers API
app.get("/api/customers", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
    },
    {
      id: 2,
      name: "Amit Kumar",
      email: "amit@gmail.com",
    },
  ]);
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});