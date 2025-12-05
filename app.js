const express = require("express");

const app = express();

//Routes
const operatorRoutes = require("./routes/opreatorRoutes");

// Middlewares

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.status(200).json({ message: "API is running..." });
});

app.use("/api", operatorRoutes);

app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({
    error: 1,
    msg: "Internal Server Error",
  });
});

module.exports = app;

// const express = require('express');
// const knexdb = require('./config/db');  // Adjust path if needed
// require('dotenv').config();

// const app = express();

// app.get('/', (req, res) => {
//   res.send('Server is running');
// });

// // DB connection test route
// app.get('/test-db', async (req, res) => {
//   try {
//     // Simple test query to verify DB connection
//     await knexdb.raw('SELECT 1');
//     res.json({ db: 'Connection successful' });
//   } catch (error) {
//     console.error('DB connection error:', error);
//     res.status(500).json({ db: 'Connection failed', error: error.message });
//   }
// });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
