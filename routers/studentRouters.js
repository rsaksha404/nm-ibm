const express = require('express');
const router = express.Router();

let students = [
    { id: 1, name: "Lizzie", dept: "CSE", age: 20 },
    { id: 2, name: "Leroy", dept: "Civil", age: 19 }
];

// GET all students
router.get('/', (req, res) => {
    res.json(students);
});

// UPDATE MULTIPLE students
router.put('/', (req, res) => {
    const updates = req.body; // array of updates

    updates.forEach(update => {
        students = students.map(student =>
            student.id === update.id
                ? {
                    ...student,
                    name: update.name ?? student.name,
                    dept: update.dept ?? student.dept,
                    age: update.age ?? student.age
                }
                : student
        );
    });

    res.json({
        message: "Students updated successfully",
        students
    });
});

// ADD one or multiple students
router.post('/', (req, res) => {
    const newStudents = req.body;

    if (Array.isArray(newStudents)) {
        students.push(...newStudents);
    } else {
        students.push(newStudents);
    }

    res.status(201).json({
        message: "Student(s) added successfully",
        students
    });
});
/*
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    students = students.filter(student => student.id !== id);

    res.json({
        message: "Student deleted successfully",
        students
    });
});
*/
router.delete('/',(req,res) =>{
    const idsToDelete = req.body;
    students = students.filter(student => !idsToDelete.includes(student.id));
    res.json({
        message: "Student deleted successfully",
        students
    });
})
module.exports = router;
