const Student = require("../models/Student");

// ===================================================
// PILLAR 3: THE ACTION - CRUD & RESTful HTTP
// ===================================================
// Mapping (matches PDF page 13):
//   CREATE  = POST   = INSERT
//   READ    = GET    = SELECT
//   UPDATE  = PUT    = UPDATE
//   DELETE  = DELETE = DELETE

// CREATE - Add a new student record
exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, data: student });
  } catch (error) {
    // Handles validation errors (e.g. duplicate email, missing fields)
    res.status(400).json({ success: false, message: error.message });
  }
};

// READ - Get all students (supports optional ?course= filter)
exports.getAllStudents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.course) filter.course = req.query.course;

    const students = await Student.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: students.length, data: students });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// READ - Get a single student by ID
exports.getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE - Update an existing student
exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true, // return the updated document
      runValidators: true, // re-run schema validation (CHECK constraints)
    });
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE - Remove a student record
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: "Student not found" });
    }
    res.status(200).json({ success: true, message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
