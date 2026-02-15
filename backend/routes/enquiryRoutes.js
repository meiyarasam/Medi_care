const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');

// POST /api/enquiry
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, service, message } = req.body;
        if (!name || !email || !phone || !service || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        const newEnquiry = new Enquiry({ name, email, phone, service, message });
        await newEnquiry.save();
        res.status(201).json({ message: 'Enquiry submitted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// GET /api/enquiry
router.get('/', async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });
        res.json(enquiries);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server Error' });
    }
});

// DELETE /api/enquiry/:id
router.delete('/:id', async (req, res) => {
    try {
        const enquiry = await Enquiry.findById(req.params.id);
        if (!enquiry) {
            return res.status(404).json({ error: 'Enquiry not found' });
        }
        await enquiry.deleteOne();
        res.json({ message: 'Enquiry removed' });
    } catch (err) {
        console.error(err);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ error: 'Enquiry not found' });
        }
        res.status(500).json({ error: 'Server Error' });
    }
});

module.exports = router;
