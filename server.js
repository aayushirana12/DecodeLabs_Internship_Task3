const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

// ===================================================
// PILLAR 4: THE SHIELD - Integrity & Security
// ===================================================
// - Mongoose automatically parameterizes queries, so user input is
//   never directly concatenated into a query string. This is the
//   equivalent of "parameterized queries" shown on PDF page 16,
//   protecting against NoSQL/SQL injection style attacks.
// - Schema-level UNIQUE / required / enum / min-max act as the
//   CHECK / NOT NULL / UNIQUE constraints shown on PDF page 14.

const app = express();

// Connect to Database (Pillar 2)
connectDB();

// Middleware
app.use(cors());
app.use(express.json()); // parse JSON request bodies safely

// Routes (Pillar 3)
app.use("/api/students", studentRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("🚀 DecodeLabs Project 3 - Database Integration API is running");
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Global error handler (catches unexpected errors)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: "Server Error" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
