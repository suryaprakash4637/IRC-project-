const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Add a new student
router.post('/', async (req, res) => {
  try {
    const { studentName, grade, subject } = req.body;

    // Validation
    if (!studentName || !grade || !subject) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const student = new Student({
      studentName: studentName.trim(),
      grade: grade.trim(),
      subject: subject.trim()
    });

    const savedStudent = await student.save();
    res.status(201).json(savedStudent);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT - Update a student
router.put('/:id', async (req, res) => {
  try {
    const { studentName, grade, subject } = req.body;

    // Validation
    if (!studentName || !grade || !subject) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      {
        studentName: studentName.trim(),
        grade: grade.trim(),
        subject: subject.trim()
      },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Delete a student
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully', student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

