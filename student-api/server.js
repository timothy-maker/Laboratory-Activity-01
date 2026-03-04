const express = require('express');
const app = express();
const PORT = 3000;

// 4. Sample Student Dataset
const students = [
    { id: 1, firstname: "John", lastname: "Doe", course: "BSIT", year_level: "3", section: "A", gender: "Male" },
    { id: 2, firstname: "Jane", lastname: "Smith", course: "BSCS", year_level: "2", section: "B", gender: "Female" },
    { id: 3, firstname: "Alice", lastname: "Guo", course: "BSIS", year_level: "4", section: "A", gender: "Female" },
    { id: 4, firstname: "Bob", lastname: "Reyes", course: "BSIT", year_level: "1", section: "C", gender: "Male" },
    { id: 5, firstname: "Charlie", lastname: "Puth", course: "BSCS", year_level: "3", section: "B", gender: "Male" }
];

// 5. Custom Middleware - Logger
app.use((req, res, next) => {
    const timestamp = new Date().toLocaleString();
    console.log(`[${timestamp}] ${req.method} request to: ${req.url}`);
    next(); // Pass control to the next handler
});

// 6. API Route – View All Students
app.get('/api/students', (req, res) => {
    res.status(200).json(students);
});

// 7. API Route – View Student by ID
app.get('/api/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);
    const student = students.find(s => s.id === studentId);

    if (student) {
        res.status(200).json(student);
    } else {
        res.status(404).json({ message: `Student with ID ${studentId} not found.` });
    }
});

// 8. Handle Unknown Routes (404 Error)
app.use((req, res) => {
    res.status(404).json({ error: "Route not found. Please check the URL." });
});

// 3. Start the Server
app.listen(PORT, () => {
    console.log(`Server is running successfully on http://localhost:${PORT}`);
});