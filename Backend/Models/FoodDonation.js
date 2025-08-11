const mongoose = require('mongoose');

const foodDonationSchema = new mongoose.Schema({
    donorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    foodItem: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    expiryDate: {
        type: Date,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: 'available',
        enum: ['available', 'claimed', 'expired']
    }
}, { timestamps: true }); // This automatically creates createdAt & updatedAt

module.exports = mongoose.model('FoodDonation', foodDonationSchema);
