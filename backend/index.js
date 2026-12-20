
const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

app.use(cors());
app.use(express.json());

// 1. Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });

// 2. Create Schema
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    course: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: "enrolled"
    }
});

// 3. Create Model
const Student = mongoose.model(
    "Student",
    studentSchema,
    "students"
);

// 4. INSERT ONE STUDENT
app.post('/students', async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.status(201).send(student);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

// 5. INSERT MULTIPLE STUDENTS
app.post('/students/bulk', async (req, res) => {
    try {
        const students = await Student.insertMany(req.body);
        res.status(201).send(students);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

// 6. FETCH ALL STUDENTS
app.get('/students', async (req, res) => {
    try {
        const students = await Student.find();
        res.send(students);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// 7. FETCH STUDENTS BY COURSE
app.get('/students/course/:course', async (req, res) => {
    try {
        const students = await Student.find({
            course: req.params.course
        });
        res.send(students);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// 8. UPDATE ONE STUDENT
app.patch('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).send("Student not found");
        }

        res.send(student);
    } catch (error) {
        res.status(400).send(error.message);
    }
});

// 9. UPDATE MULTIPLE STUDENTS
app.patch('/students/bulk/status', async (req, res) => {
    try {
        const result = await Student.updateMany(
            { course: "MERN Stack", status: "enrolled" },
            { $set: { status: "completed" } }
        );

        res.send(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// 10. DELETE ONE STUDENT
app.delete('/students/:id', async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).send("Student not found");
        }

        res.send({ message: "Student deleted successfully" });
    } catch (error) {
        res.status(400).send(error.message);
    }
});

// 11. DELETE ALL STUDENTS (PRACTICE ONLY)
app.delete('/students', async (req, res) => {
    try {
        const result = await Student.deleteMany({});
        res.send(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// 12. QUERY OPERATORS
app.post('/students/search', async (req, res) => {
    try {
        const students = await Student.find(req.body);
        res.send(students);
    } catch (error) {
        res.status(400).send(error.message);
    }
});
const PORT = process.env.PORT || 5000;
// Start server
app.listen(PORT, () => {
    console.log("Server is running on port 5000");
});
