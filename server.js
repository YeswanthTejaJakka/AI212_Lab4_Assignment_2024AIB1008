// Import necessary modules
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies 
app.use(express.json());


let studentData = [
    { id: 101, name: "Jakka Yeswanth Teja", branch: "Artificial Intelligence" },
    { id: 102, name: "Mahesh Babu", branch: "Artificial Intelligence" },
    { id: 103, name: "Kotha Dhakshin", branch: "Artificial Ingelligence" }
];

// Root Endpoint (Optional, for testing server status)
app.get('/', (req, res) => {
    res.send('Student Management API (Lab 4) is running.');
});


app.get('/students', (req, res) => {
    res.status(200).json(studentData);
});


app.get('/students/:id', (req, res) => {
    const searchId = parseInt(req.params.id);
    const foundStudent = studentData.find(student => student.id === searchId);

    
    if (!foundStudent) {
        return res.status(404).json({ error: "Student ID not found in records." });
    }
    res.status(200).json(foundStudent);
});


app.post('/students', (req, res) => {
    const { name, branch } = req.body;

    
    if (!name || !branch || name.trim() === "" || branch.trim() === "") {
        return res.status(400).json({ error: "Validation Failed: Name and Branch are required." });
    }

    
    const newId = studentData.length > 0 ? studentData[studentData.length - 1].id + 1 : 101;

    const newRecord = {
        id: newId,
        name: name.trim(),
        branch: branch.trim()
    };

    studentData.push(newRecord);
    res.status(201).json({ message: "Student added successfully", student: newRecord });
});


app.put('/students/:id', (req, res) => {
    const updateId = parseInt(req.params.id);
    const student = studentData.find(s => s.id === updateId);

    if (!student) {
        return res.status(404).json({ error: "Cannot update: Student not found." });
    }

    const { name, branch } = req.body;

    // Update fields if they are provided in the body
    if (name && name.trim() !== "") student.name = name.trim();
    if (branch && branch.trim() !== "") student.branch = branch.trim();

    res.status(200).json({ message: "Student details updated", student: student });
});


app.delete('/students/:id', (req, res) => {
    const deleteId = parseInt(req.params.id);
    const index = studentData.findIndex(s => s.id === deleteId);

    if (index === -1) {
        return res.status(404).json({ error: "Cannot delete: Student not found." });
    }

    
    const deletedEntry = studentData.splice(index, 1);

    res.status(200).json({
        message: "Student record deleted successfully",
        deletedStudent: deletedEntry[0]
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});