const express = require('express');
const path = require('path');
const { Pool } = require('pg');

const app = express();

app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
 app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src', 'index.html'));
});

app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    await pool.query(
      'INSERT INTO users (username, password) VALUES ($1, $2)',
      [username, password]
    );
    res.status(200).send('login successful');
  } catch (err) {
    res.status(500).send('Error saving login');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.post('/register', async (req, res) => {
  const { username, firstName, secondName, nationalId, phoneNumber, password } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO users (username, first_name, second_name, national_id, phone_number, password)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [username, firstName, secondName, nationalId, phoneNumber, password]
    );
    res.status(201).json({ message: 'User created', user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

