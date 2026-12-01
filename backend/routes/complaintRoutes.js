const express = require('express');
const Complaint = require('../models/Complaint');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const email = req.query.email;
    const query = req.query.admin === 'true' ? {} : (email ? { email: email.toLowerCase() } : null);
    if (!query) return res.status(400).json({ message: 'Email is required.' });
    const complaints = await Complaint.find(query).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) { res.status(500).json({ message: 'Unable to fetch complaints.' }); }
});

router.post('/', async (req, res) => {
  try {
    const { studentName, email, category, subject, description } = req.body;
    if (![studentName, email, category, subject, description].every(v => typeof v === 'string' && v.trim()))
      return res.status(400).json({ message: 'Please complete all fields.' });
    const complaint = await Complaint.create({ studentName, email, category, subject, description });
    res.status(201).json(complaint);
  } catch (err) { res.status(500).json({ message: 'Unable to submit complaint.' }); }
});

router.patch('/:id', async (req, res) => {
  try {
    const allowed = ['Pending', 'In Progress', 'Resolved'];
    if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status.' });
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
    res.json(complaint);
  } catch (err) { res.status(500).json({ message: 'Unable to update complaint.' }); }
});

router.delete('/:id', async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found.' });
    if (complaint.email !== (req.query.email || '').toLowerCase()) return res.status(403).json({ message: 'Not allowed.' });
    if (complaint.status !== 'Pending') return res.status(400).json({ message: 'Only pending complaints can be deleted.' });
    await complaint.deleteOne();
    res.json({ message: 'Complaint deleted.' });
  } catch (err) { res.status(500).json({ message: 'Unable to delete complaint.' }); }
});
module.exports = router;
