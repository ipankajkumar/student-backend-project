import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  exam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Exam",
    required: true,
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
    required: true,
  },
  marksObtained: {
    type: Number,
    required: true,
    min: 0,
  },
  totalMarks: {
    type: Number,
    required: true,
  },
  percentage: Number,
  grade: {
    type: String,
    enum: ["A+", "A", "B+", "B", "C", "D", "F"],
  },
  status: {
    type: String,
    enum: ["passed", "failed"],
  },
  remarks: String,
  academicYear: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Auto-calculate percentage, grade, and status before saving
resultSchema.pre("save", function (next) {
  this.percentage = (this.marksObtained / this.totalMarks) * 100;

  if (this.percentage >= 90) this.grade = "A+";
  else if (this.percentage >= 80) this.grade = "A";
  else if (this.percentage >= 70) this.grade = "B+";
  else if (this.percentage >= 60) this.grade = "B";
  else if (this.percentage >= 50) this.grade = "C";
  else if (this.percentage >= 40) this.grade = "D";
  else this.grade = "F";

  this.status = this.percentage >= 40 ? "passed" : "failed";
  next();
});

export const ResultModel = mongoose.model("Result", resultSchema);
