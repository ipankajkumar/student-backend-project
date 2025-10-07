import { ResultModel } from "../models/result.model.js";
import { Studentmodel } from "../models/student.mode.js";
import { exammodel } from "../models/exam.model.js";
import { Coursemodel } from "../models/course.model.js";

// CREATE Result
export const createResultService = async (data) => {
  const { studentEmail, examCode, courseCode, marksObtained, totalMarks, remarks, academicYear } = data;

  const student = await Studentmodel.findOne({ email: studentEmail });
  const exam = await exammodel.findOne({ subjectCode: examCode });
  const course = await Coursemodel.findOne({ courseCode: courseCode });

  if (!student || !exam || !course) {
    throw new Error("Invalid student, exam, or course details");
  }

  const result = new ResultModel({
    student: student._id,
    exam: exam._id,
    course: course._id,
    marksObtained,
    totalMarks,
    remarks,
    academicYear,
  });

  await result.save();
  return result;
};

// GET Results by Student
export const getResultsByStudentService = async (studentEmail) => {
  const student = await Studentmodel.findOne({ email: studentEmail });
  if (!student) throw new Error("Student not found");

  return await ResultModel.find({ student: student._id })
    .populate("exam")
    .populate("course");
};

// UPDATE Result
export const updateResultService = async (studentEmail, courseCode, updateData) => {
  const student = await Studentmodel.findOne({ email: studentEmail });
  const course = await Coursemodel.findOne({ courseCode });

  if (!student || !course) throw new Error("Student or Course not found");

  const result = await ResultModel.findOneAndUpdate(
    { student: student._id, course: course._id },
    updateData,
    { new: true }
  );

  if (!result) throw new Error("Result not found");
  return result;
};

// DELETE Result
export const deleteResultService = async (studentEmail, courseCode) => {
  const student = await Studentmodel.findOne({ email: studentEmail });
  const course = await Coursemodel.findOne({ courseCode });

  if (!student || !course) throw new Error("Student or Course not found");

  const deleted = await ResultModel.findOneAndDelete({ student: student._id, course: course._id });
  if (!deleted) throw new Error("Result not found");
  return { msg: "Result deleted successfully" };
};