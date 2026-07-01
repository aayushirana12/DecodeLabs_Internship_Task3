const mongoose = require("mongoose");

// ===================================================
// PILLAR 1: THE BLUEPRINT - Schema & Design
// ===================================================
// This schema enforces data integrity AT THE DATABASE LEVEL
// (matches PDF page 14: "Database is the Final Source of Truth")

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"], // NOT NULL constraint
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"], // NOT NULL constraint
      unique: true, // UNIQUE constraint - prevents duplicate emails
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [16, "Age must be at least 16"], // CHECK constraint
      max: [100, "Age must be realistic"],
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      enum: {
        values: [
          "Full Stack Development",
          "Data Science",
          "UI/UX Design",
          "Cloud Computing",
          "Cybersecurity",
        ],
        message: "{VALUE} is not a supported course",
      },
    },
    enrollmentStatus: {
      type: String,
      enum: ["active", "completed", "dropped"],
      default: "active",
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt automatically
  }
);

module.exports = mongoose.model("Student", studentSchema);
