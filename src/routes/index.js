const express = require('express');
const authRoutes = require('./authRoutes');
const itemRoutes = require('./itemRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/items', itemRoutes);

module.exports = router;
