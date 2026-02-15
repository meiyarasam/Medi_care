const express = require('express');
const router = express.Router();

// POST /api/auth/login
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    // Hardcoded Admin Credentials
    if (email === 'admin@medicare.com' && password === 'admin123') {
        res.json({
            message: 'Login successful',
            user: {
                id: 'admin_id',
                name: 'Admin User',
                email: 'admin@medicare.com',
                isAdmin: true
            }
        });
    } else {
        res.status(401).json({ error: 'Invalid credentials' });
    }
});

module.exports = router;
