const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const port = 3000;
const dbPath = path.join(__dirname, 'patients.db');

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
    return;
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      patientId TEXT UNIQUE NOT NULL,
      patientFirstName TEXT,
      patientLastName TEXT,
      patientDateOfBirth TEXT,
      patientHeight TEXT,
      patientWeight TEXT,
      patientSex TEXT,
      patientMobile TEXT,
      patientEmail TEXT,
      patientHistory TEXT,
      patientBmi TEXT,
      patientBmiCat TEXT
    )
  `, (createErr) => {
    if (createErr) {
      console.error('Error creating table:', createErr.message);
    } else {
      console.log('Database ready.');
    }
  });
});

app.get('/patients', (req, res) => {
  db.all('SELECT * FROM patients ORDER BY id DESC', [], (err, rows) => {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ error: 'Unable to fetch patients' });
    }

    res.json(rows);
  });
});

app.post('/patients', (req, res) => {
  const patient = req.body;

  if (!patient || !patient.patientId) {
    return res.status(400).json({ error: 'Patient ID is required' });
  }

  if (!patient.patientFirstName) {
    return res.status(400).json({ error: 'First name is required' });
  }

  db.get('SELECT id FROM patients WHERE patientId = ?', [patient.patientId], (err, existingPatient) => {
    if (err) {
      console.error('Duplicate check error:', err.message);
      return res.status(500).json({ error: 'Unable to validate patient ID' });
    }

    if (existingPatient) {
      return res.status(409).json({ error: 'Patient ID must be unique' });
    }

    const sql = `
      INSERT INTO patients (
        patientId,
        patientFirstName,
        patientLastName,
        patientDateOfBirth,
        patientHeight,
        patientWeight,
        patientSex,
        patientMobile,
        patientEmail,
        patientHistory,
        patientBmi,
        patientBmiCat
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      patient.patientId || '',
      patient.patientFirstName || '',
      patient.patientLastName || '',
      patient.patientDateOfBirth || '',
      patient.patientHeight || '',
      patient.patientWeight || '',
      patient.patientSex || '',
      patient.patientMobile || '',
      patient.patientEmail || '',
      patient.patientHistory || '',
      patient.patientBmi || '',
      patient.patientBmiCat || ''
    ];

    db.run(sql, values, function (insertErr) {
      if (insertErr) {
        console.error('Insert error:', insertErr.message);

        if (insertErr.message.includes('UNIQUE constraint failed')) {
          return res.status(409).json({ error: 'Patient ID must be unique' });
        }

        return res.status(500).json({ error: 'Unable to save patient' });
      }

      res.status(201).json({
        message: 'Patient saved successfully',
        id: this.lastID
      });
    });
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
