const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 3000;

// Middleware to parse JSON data
app.use(express.json());
app.use(cors());

// Arrays to hold teachers, classes, and the timetable
let teachers = [];
let classes = [];

// Serve the static HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route to add a teacher
app.post('/add-teacher', (req, res) => {
    const { name, subject, availability } = req.body;
    teachers.push({ name, subject, availability });
    res.json({ message: 'Teacher added successfully!' });
});

// Route to add a class
app.post('/add-class', (req, res) => {
    const { className, subjects } = req.body;
    classes.push({ className, subjects });
    res.json({ message: 'Class added successfully!' });
});

// Route to assign teachers to subjects for a class
app.post('/assign-teachers', (req, res) => {
    const { className, subjects, teachersList, times } = req.body;

    const cls = classes.find(c => c.className === className);
    if (!cls) {
        return res.status(404).json({ message: 'Class not found!' });
    }

    // Here you would assign teachers to subjects for the class
    cls.teachers = teachersList.map((teacher, index) => {
        return {
            teacher,
            subject: subjects[index],
            time: times[index]
        };
    });

    res.json({ message: 'Teachers assigned successfully!' });
});

// Route to get all classes (for populating the select dropdown)
app.get('/get-classes', (req, res) => {
    res.json(classes); // Send the list of classes to the frontend
});

// Route to generate the timetable
app.get('/generate-timetable', (req, res) => {
    const timetable = [];

    classes.forEach(cls => {
        let schedule = [];
        cls.subjects.forEach((subject, index) => {
            const teacher = cls.teachers.find(t => t.subject === subject);

            if (teacher) {
                schedule.push({
                    subject,
                    teacher: teacher.teacher,
                    time: teacher.time
                });
            }
        });
        timetable.push({ class: cls.className, schedule });
    });

    console.log("Generated Timetable:", timetable);  // Log the timetable to the console

    res.json(timetable);  // Send the timetable as JSON
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
