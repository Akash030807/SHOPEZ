const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
    bannerImage: { type: String },
    categories: [{ type: String }],
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Admin', adminSchema);
