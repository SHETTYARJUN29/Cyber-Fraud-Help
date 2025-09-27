const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'reports.json');

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Create file if not exists
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, '[]');

// Handle form submissions
app.post('/submit', (req, res) => {
  const { name, email, phone, type, platform, amount, details } = req.body;
  const report = {
    id: Date.now(),
    name, email, phone, type, platform, amount, details,
    status: 'received',
    submittedAt: new Date().toISOString()
  };

  // Save to JSON file
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  data.push(report);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

  console.log("New Report:", report);
  res.sendFile(path.join(__dirname, 'thankyou.html'));
});

// API to view reports
app.get('/reports', (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
