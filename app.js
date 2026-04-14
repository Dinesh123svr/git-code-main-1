const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 8080;

// Serve static files
app.use(express.static(path.join(__dirname)));

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 🔥 IMPORTANT FIX HERE
app.listen(port, '0.0.0.0', () => {
    console.log(`Server is running on port ${port}`);
});
