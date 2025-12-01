// server.js

// npm install express cors mongoose body-parser

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

// Load model trước (quan trọng để tránh MissingSchemaError)
require('./api/models/todoListModel');

const todoListRoute = require('./api/routes/todoListRoute');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// --- Routes ---
todoListRoute(app);

// --- Handle 404 ---
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found.' });
});

// --- MongoDB connection (local or Atlas) ---
mongoose.set('strictQuery', true);

// 👉 Nếu bạn muốn dùng MongoDB Atlas:
const PASSWORD = encodeURIComponent('Conan4869');
const URI = `mongodb+srv://anhvt:${PASSWORD}@cluster0.7rolvvh.mongodb.net/?appName=Cluster0`;
mongoose.connect(URI, { dbName: 'TodoListDB' })  // Dùng Atlas

// --- Start server ---
app.listen(PORT, () => {
  console.log(`✅ Todo list API server running on: http://localhost:${PORT}`);
});
