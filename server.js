require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'client/build')));

// API endpoint for client config
app.get('/api/config', (req, res) => {
  res.json({
    companyName: "Client's Company",
    history: "Founded in 2010, we are a leading seller of quality products on Amazon, eBay, and more.",
    mainAddress: "123 Prestige Ave, City, State 12345",
    warehouseAddress: "456 Industrial Rd, City, State 12345"
  });
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
