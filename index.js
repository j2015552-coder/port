require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Serve the HTML file from the 'public' folder
app.use(express.static('public'));

// Connect to TiDB Cloud
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  ssl: { 
    minVersion: 'TLSv1.2', 
    rejectUnauthorized: false // THIS FIXES YOUR ERROR
  }
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to TiDB: ' + err.stack);
    return;
  }
  console.log('Connected to TiDB Cloud!');
});

// The "Test Connection" button uses this part
app.get('/api/test', (req, res) => {
  connection.query('SELECT "Database Connection Successful!" AS message', (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).json({ message: "Database Error" });
    } else {
      res.json(results[0]);
    }
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});