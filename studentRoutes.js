const express = require("express");
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// RESTful routes (matches PDF page 13 mapping)
router.post("/", createStudent);        // CREATE
router.get("/", getAllStudents);        // READ (all)
router.get("/:id", getStudentById);     // READ (one)
router.put("/:id", updateStudent);      // UPDATE
router.delete("/:id", deleteStudent);   // DELETE

module.exports = router;
