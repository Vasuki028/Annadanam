const express = require('express');
const router = express.Router();
const authMiddleware = require('../Middleware/AuthMiddleware');
const FoodDonation = require('../Models/FoodDonation');

// // Protected route for donating food
// router.post('/donate', authMiddleware, (req, res) => {
//     res.send(`Hello ${req.user.role}, you can now post surplus food`);
// });

module.exports = router;


// const Donation = require('../Models/Donation');

// router.post('/donate', authMiddleware, async (req, res) => {
//     const { foodItem, quantity, expiryTime, pickupLocation } = req.body;

//     try {
//         const newDonation = new Donation({
//             donor: req.user.id,
//             foodItem,
//             quantity,
//             expiryTime,
//             pickupLocation
//         });

//         await newDonation.save();

//         res.status(201).json({ message: "Food donation posted successfully!" });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Server error while posting donation" });
//     }
// });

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


router.get('/available', async (req, res) => {
    try {
        const donations = await FoodDonation.find({ status: 'available' }).sort({ createdAt: -1 });
        res.status(200).json(donations);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});



// PATCH route to claim a donation
router.patch('/claim/:id', async (req, res) => {
    try {
        const donation = await FoodDonation.findById(req.params.id);
        if (!donation) return res.status(404).json({ error: 'Donation not found' });

        donation.status = 'claimed';
        await donation.save();

        res.status(200).json({ message: 'Donation claimed successfully!' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});


