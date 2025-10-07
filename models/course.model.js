import mongoose from "mongoose";

const courseschema = mongoose.Schema({
  courseCode: {
    type: String,
    required: true,
    unique: true, // subjectCode ko unique banate hai
    uppercase: true // e.g., SCI102
  },
  title: {
    type: String,
    required: true,  // (not require, correct is required)
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Teacher",
    required: true
  },
  students: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student"
    }
  ],
  duration: { 
    type: String  // ex: "3 months"
  },
  credits: {
    type: Number,
    default: 0
  },
  level: { 
    type: String, 
    enum: ["beginner", "intermediate", "advanced"],
    default: "beginner"
  },
  category: { 
    type: String,
    trim: true
  },
  prerequisites: {
    type: String // ex: "Basic Math, English"
  },
  capacity: {
    type: Number // max number of students
  },
  status: {
    type: String,
    enum: ["upcoming", "active", "completed"],
    default: "upcoming"
  },
  startDate: { 
    type: Date 
  },                     
  endDate: { 
    type: Date
  },                       
  createdAt: { 
    type: Date, 
    default: Date.now
  }
});

export const Coursemodel = mongoose.model("Course", courseschema)