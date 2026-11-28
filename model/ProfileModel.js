const mongoose = require('mongoose');

const profileSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 1
    }
}, { timestamps: true });

const profileModel = mongoose.model('profile', profileSchema);

module.exports = profileModel;
