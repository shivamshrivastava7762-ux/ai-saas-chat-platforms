const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, "db.json");

function readDB() {
  return JSON.parse(fs.readFileSync(dbPath, "utf8"));
}

function writeDB(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Backend Running Successfully",
  });
});

// Dashboard Stats API
app.get("/api/stats", (req, res) => {
  const db = readDB();

  res.json({
    tickets: 1200,
    satisfaction: "98%",
    automation: "24/7",
    customers: db.customers.length,
    users: db.users.length,
  });
});

// Customers API
app.get("/api/customers", (req, res) => {
  const db = readDB();
  res.json(db.customers);
});

// Add Customer API
app.post("/api/customers", (req, res) => {
  const db = readDB();
  const { name, email } = req.body;

  if (!name || !email) {
    return res.json({
      success: false,
      message: "Name and email required",
    });
  }

  const newCustomer = {
    id: Date.now(),
    name,
    email,
  };

  db.customers.push(newCustomer);
  writeDB(db);

  res.json({
    success: true,
    customer: newCustomer,
  });
});

// Signup API
app.post("/api/signup", (req, res) => {
  const db = readDB();
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.json({
      success: false,
      message: "All fields are required",
    });
  }

  const existingUser = db.users.find((user) => user.email === email);

  if (existingUser) {
    return res.json({
      success: false,
      message: "User already exists",
    });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
  };

  db.users.push(newUser);
  writeDB(db);

  res.json({
    success: true,
    message: "User registered successfully",
    user: newUser,
  });
});

// Login API
app.post("/api/login", (req, res) => {
  const db = readDB();
  const { email, password } = req.body;

  const user = db.users.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return res.json({
      success: false,
      message: "Invalid email or password",
    });
  }

  res.json({
    success: true,
    message: "Login successful",
    user,
  });
});

// AI Reply API
app.post("/api/ai-reply", (req, res) => {
  const { message } = req.body;

  let reply = "Thank you for contacting support. Our team will assist you shortly.";

  if (message?.toLowerCase().includes("refund")) {
    reply =
      "We understand your refund request. Please share your order ID so we can check the refund status.";
  } else if (message?.toLowerCase().includes("order")) {
    reply =
      "Your order query has been received. Please provide your order number for faster support.";
  } else if (message?.toLowerCase().includes("price")) {
    reply =
      "Our pricing depends on your support volume and automation requirements.";
  }

  res.json({
    success: true,
    reply,
  });
});
app.get("/api/test-signup", (req, res) => {
  res.json({
    success: true,
    message: "Signup route test working",
  });
});

// Start Server
app.get("/test", (req, res) => {
  res.send("TEST OK");
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});