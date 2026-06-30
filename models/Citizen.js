const mongoose = require('mongoose');

const CitizenSchema = new mongoose.Schema({
  NDI_ID: {
    type: Number,
    required: true,
    unique: true,
    index: true
  },
  FirstName: {
    type: String,
    required: true,
    trim: true
  },
  LastName: {
    type: String,
    required: true,
    trim: true
  },
  DoB: {
    type: String, // format: DD-MM-YYYY
    required: true,
    match: /^\d{2}-\d{2}-\d{4}$/
  },
  Email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  Phone: {
    type: String,
    required: true,
    trim: true
  },
  Occupation: {
    type: [String],
    default: []
  },
  Nationality: {
    type: String,
    default: 'Sri Lankan'
  },
  Blood_Group: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'],
    default: 'Unknown'
  }
}, { timestamps: true });

module.exports = mongoose.model('Citizen', CitizenSchema);
