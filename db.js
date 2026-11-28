const mongoose = require('mongoose');

const connectDB = () => {
    mongoose.connect('mongodb://localhost:27017/user_management')
        .then(() => console.log('MongoDB connected...'))
        .catch((err) => console.log(err));
};

module.exports = { connectDB };
 