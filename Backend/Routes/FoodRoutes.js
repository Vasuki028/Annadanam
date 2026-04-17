const express = require('express');
const router = express.Router();
const authMiddleware = require('../Middleware/AuthMiddleware');
const FoodDonation = require('../Models/FoodDonation');

// POST /api/food/donate
router.post('/donate', authMiddleware, async (req, res) => {
    try {
        const { foodItem, quantity, expiryDate, location } = req.body;

        if (!foodItem || !quantity || !expiryDate || !location) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const newDonation = new FoodDonation({
            donorId: req.user.id,
            foodItem,
            quantity,
            expiryDate,
            location
        });

        await newDonation.save();

        res.status(201).json({ message: 'Food donation posted successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /api/food/available
router.get('/available', async (req, res) => {
    try {
        const donations = await FoodDonation.find({ status: 'available' }).sort({ createdAt: -1 });
        res.status(200).json(donations);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// PATCH /api/food/claim/:id
router.patch('/claim/:id', async (req, res) => {
    try {
        const donation = await FoodDonation.findById(req.params.id);
        if (!donation) return res.status(404).json({ error: 'Donation not found' });

        if (donation.status !== 'available') {
            return res.status(400).json({ message: 'Donation already claimed or picked' });
        }

        donation.status = 'claimed';
        donation.claimedAt = new Date();
        await donation.save();

        res.status(200).json({ message: 'Donation claimed successfully!', donation });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// PATCH /api/food/pick/:id
router.patch('/pick/:id', async (req, res) => {
    try {
        const donation = await FoodDonation.findById(req.params.id);
        if (!donation) return res.status(404).json({ error: 'Donation not found' });

        if (donation.status !== 'claimed') {
            return res.status(400).json({ message: 'Donation must be claimed before picking' });
        }

        donation.status = 'picked';
        donation.pickedAt = new Date();
        await donation.save();

        res.status(200).json({ message: 'Donation marked as picked!', donation });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /api/food/claimed
router.get('/claimed', async (req, res) => {
    try {
        const donations = await FoodDonation.find({ status: 'claimed' }).sort({ claimedAt: -1 });
        res.json(donations);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
