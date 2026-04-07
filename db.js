const mongoose = require('mongoose');

// Define the MongoDB connection url
const mongoUrl = 'mongodb://localhost:27017/hotels'

// Connect to MongoDB
mongoose.connect(mongoUrl)

// Get the default connection
const db = mongoose.connection; 

// Define event listeners for the connection
db.on('connected', () => {
    console.log('Connected to MongoDB successfully!');
});

db.on('error', (err) => {
    console.error('Error connecting to MongoDB:', err);
});

db.on('disconnected', () => {
    console.log('Disconnected from MongoDB.');
});

// Export the connection for use in other modules
module.exports = db;

