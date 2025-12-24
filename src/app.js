const express = require('express');

const app = express();
app.use(express.json());

app.use('/auth', require('./routes/authRoutes'));
app.use('/folders', require('./routes/folderRoutes'));
app.use('/notes', require('./routes/noteRoutes'));

module.exports = app;
