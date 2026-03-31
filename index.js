require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  ssl: { minVersion: 'TLSv1.2', rejectUnauthorized: false }
});

// Route to save messages to TiDB
app.post('/api/message', (req, res) => {
    const { name, email, message } = req.body;
    const query = 'INSERT INTO messages (name, email, message) VALUES (?, ?, ?)';
    
    connection.query(query, [name, email, message], (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).json({ error: 'Database error' });
        } else {
            res.json({ success: true });
        }
    });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});