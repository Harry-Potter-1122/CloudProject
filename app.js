const express = require('express');
const app = express();

const PORT = 3000;

// Serve static files (CSS, images if needed)
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});