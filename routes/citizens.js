const express = require('express');
const router = express.Router();
const Citizen = require('../models/Citizen');

// Helpers
const notFound = (res, msg='Citizen not found') => res.status(404).json({ error: msg });
const badReq = (res, msg='Bad Request') => res.status(400).json({ error: msg });

// Insert a Citizen
router.post('/', async (req, res) => {
  try {
    const citizen = await Citizen.create(req.body);
    res.status(201).json(citizen);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Show all Citizens
router.get('/', async (req, res) => {  
  const citizens = await Citizen.find().sort({ createdAt: -1 });
  res.json(citizens);
});

// Find a Citizen by NDI ID
router.get('/by-ndi/:ndi', async (req, res) => {
  const ndi = Number(req.params.ndi);
  const citizen = await Citizen.findOne({ NDI_ID: ndi });
  if (!citizen) return notFound(res);
  res.json(citizen);
});

// Find Citizen by First Name
router.get('/by-firstname/:name', async (req, res) => {
  const regex = new RegExp(`^${req.params.name}$`, 'i');
  const results = await Citizen.find({ FirstName: regex });
  res.json(results);
});

// Find Citizen by Last Name
router.get('/by-lastname/:name', async (req, res) => {
  const regex = new RegExp(`^${req.params.name}$`, 'i');
  const results = await Citizen.find({ LastName: regex });
  res.json(results);
});

// Find Citizen by Date of Birth
router.get('/by-dob/:dob', async (req, res) => {
  const dob = req.params.dob; // DD-MM-YYYY
  const results = await Citizen.find({ DoB: dob });
  res.json(results);
});

// Find Citizen by Email
router.get('/by-email/:email', async (req, res) => {
  const email = req.params.email.toLowerCase();
  const results = await Citizen.find({ Email: email });
  res.json(results);
});

// Find Citizens by phone number
router.get('/by-phone/:phone', async (req, res) => {
  const phone = req.params.phone;
  const results = await Citizen.find({ Phone: phone });
  res.json(results);
});

// Find Citizen by Occupation
router.get('/by-occupation/:occ', async (req, res) => {
  const occ = req.params.occ;
  const results = await Citizen.find({ Occupation: { $in: [occ] } });
  res.json(results);
});

// Update Citizen NDI ID
router.put('/update-ndi/:oldNdi', async (req, res) => {
  const oldNdi = Number(req.params.oldNdi);
  const { newNdi } = req.body;
  if (!newNdi) return badReq(res, 'newNdi is required');
  const updated = await Citizen.findOneAndUpdate(
    { NDI_ID: oldNdi },
    { $set: { NDI_ID: Number(newNdi) } },
    { new: true }
  );
  if (!updated) return notFound(res);
  res.json(updated);
});

// Update Citizen by First Name
router.put('/update-by-firstname/:firstName', async (req, res) => {
  const firstName = req.params.firstName;
  const payload = req.body;
  const updated = await Citizen.updateMany(
    { FirstName: new RegExp(`^${firstName}$`, 'i') },
    { $set: payload }
  );
  res.json({ matched: updated.matchedCount ?? updated.matched, modified: updated.modifiedCount ?? updated.modified });
});

// Delete Citizen by NDI ID
router.delete('/by-ndi/:ndi', async (req, res) => {
  const ndi = Number(req.params.ndi);
  const result = await Citizen.findOneAndDelete({ NDI_ID: ndi });
  if (!result) return notFound(res);
  res.json({ deleted: true, record: result });
});

module.exports = router;
