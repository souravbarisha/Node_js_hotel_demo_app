const mongoose = require("mongoose");

// Define the schema for a person
const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true      
    },
    age: {
        type: Number,
    },
    work: {
        type: String,
        enum: ["chef", "waiter", "manager", "cleaner"],
        required: true
    },
    mobile: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    address: {
        type: String,
    },
    salary: {
        type: Number,
        required: true
    }
});

// Create a model for the person schema
const Person = mongoose.model("Person", personSchema);
// Export the model for use in other modules
module.exports = Person;