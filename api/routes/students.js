const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Could not load students.' });
  }
});

router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid student ID.' });
  }
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Could not load student.' });
  }
});

router.post('/', async (req, res) => {
  const { name, email, course } = req.body;
  if (![name, email, course].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ message: 'Name, email, and course are required.' });
  }
  try {
    const student = await Student.create({
      name: name.trim(),
      email: email.trim(),
      course: course.trim()
    });
    res.status(201).json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Email already exists.' });
    res.status(400).json({ message: 'Could not create student.' });
  }
});

router.put('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid student ID.' });
  }
  const { name, email, course } = req.body;
  if (![name, email, course].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ message: 'Name, email, and course are required.' });
  }
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name: name.trim(), email: email.trim(), course: course.trim() },
      { new: true, runValidators: true }
    );
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    res.json(student);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'Email already exists.' });
    res.status(400).json({ message: 'Could not update student.' });
  }
});

router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid student ID.' });
  }
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ message: 'Student not found.' });
    res.json({ message: 'Student deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete student.' });
  }
});

module.exports = router;
