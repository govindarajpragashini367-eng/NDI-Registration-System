/**
 * NDI Registration System - Server
 * Tech: Node.js, Express, MongoDB (Mongoose)
 */
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();


app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, 'public')));


const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ndi_db';
mongoose.connect(uri, { autoIndex: true })
  .then(() => console.log(' Connected to MongoDB'))
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });


app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date() }));
app.use('/api/citizens', require('./routes/citizens'));


app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));