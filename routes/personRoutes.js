const express = require('express');
const router = express.Router();
const Person = require('../models/person'); // Import the Person model

router.get("/", function (req, res){
    res.send("Welcome to my home page. <H1> Home </H1>");
})

router.get("/about", (req, res)=> {
    res.send("Welcome to my about page. <H1> About </H1>");
})
// Route to add a new person to the database
router.post("/add-person", async (req, res) => {
    try {
        const data = req.body;   // Get the data from the request body
        const newPerson = new Person({
           name: data.name,
           age: data.age,
           work: data.work,
           mobile: data.mobile,
           email: data.email,
           address: data.address,
           salary: data.salary

        });
        const response = await newPerson.save();
        console.log("Person added successfully:", response);
        res.status(200).json(response);
    } catch (error) {
        console.error("Error adding person:", error);
        res.status(500).json({ error: "An error occurred while adding the person." });
    }
});

//get all the persons in the database
router.get("/all", async (req, res) => {
    try {
        const persons = await Person.find();
        res.status(200).json(persons);
    } catch (error) {
        console.error("Error fetching persons:", error);
        res.status(500).json({ error: "An error occurred while fetching the persons." });
    }
});

// get list of persons by search of work
router.get("/:workType", async (req, res) => {
    try {
        const workType = req.params.workType; // Get the work type from the URL parameter
        if(workType == 'chef' || workType == 'waiter' || workType == 'manager' || workType == 'cleaner') {
            const persons = await Person.find( {work: workType } );
            console.log(`Persons with work type ${workType}:`, persons);
            res.status(200).json(persons);
        } else {
            res.status(200).json({error: 'Invalid work type provided.'});
        }
    } catch (error) {
        console.error("Error fetching persons by work type:", error);
        res.status(500).json({ error: "An error occurred while fetching the persons by work type." });
    }
});

// Route to update a person's information by their ID
router.put("/update/:id", async (req, res) => {
    try {
        const personId = req.params.id; // Get the person's ID from the URL parameter
        const updateData = req.body; // Get the updated data from the request body
        const response = await Person.findByIdAndUpdate(personId, updateData, {
            new: true, // Return the updated document
            runValidators: true // Run schema validators on the update
        });
        if(!response) {
           return res.status(404).json({ error: "Person not found." });
        } 
           
        console.log("Person updated successfully:", response);
        res.status(200).json(response);
        
    } catch (error) {
        console.error("Error updating person:", error);
        res.status(500).json({ error: "An error occurred while updating the person." });
    }
});

// Route to delete a person by their ID
router.delete("/delete/:id", async (req, res) => {
    try {   
        const personId = req.params.id; // Get the person's ID from the URL parameter
        const response = await Person.findByIdAndDelete(personId);
        if(!response) {
            return res.status(404).json({ error: "Person not found." });
        }
        console.log("Person deleted successfully:", response);
        res.status(200).json({ message: "Person deleted successfully." });
    } catch (error) {
        console.error("Error deleting person:", error);
        res.status(500).json({ error: "An error occurred while deleting the person." });
    }
});
    

module.exports = router;
