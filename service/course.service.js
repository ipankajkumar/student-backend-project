import { Coursemodel } from "../models/course.model.js";
import { Teachermodel } from "../models/teacher.model.js";
import { Studentmodel } from "../models/student.mode.js";

// Create Course
export const createCourseService = async (courseData) => {
  const { courseCode, title, description, teacherEmail, studentsEmails, ...rest } = courseData;

  if (!title || !description || !teacherEmail) {
    throw new Error("Title, Description and Teacher Email are required");
  }

  // Find teacher
  const teacher = await Teachermodel.findOne({ email: teacherEmail });
  if (!teacher) throw new Error("Teacher not found");

  // Find students
  const students = await Studentmodel.find({ email: { $in: studentsEmails } });

  const course = new Coursemodel({
    courseCode,
    title,
    description,
    teacher: teacher._id,
    students: students.map((s) => s._id),
    ...rest,
  });

  await course.save();
  return course;
};

// Get All Courses
export const getAllCoursesService = async () => {
  return await Coursemodel.find().populate("teacher").populate("students");
};

// Get Course by Teacher Email
export const getCourseByTeacherEmailService = async (teacherEmail) => {
  const teacher = await Teachermodel.findOne({ email: teacherEmail });
  if (!teacher) throw new Error("Teacher not found");

  const course = await Coursemodel.findOne({ teacher: teacher._id }).populate("students");
  if (!course) throw new Error("Course not found");
  return course;
};

// Update Course by Teacher Email
export const updateCourseByTeacherEmailService = async (teacherEmail, updateData) => {
  const teacher = await Teachermodel.findOne({ email: teacherEmail });
  if (!teacher) throw new Error("Teacher not found");

  const course = await Coursemodel.findOneAndUpdate(
    { teacher: teacher._id },
    updateData,
    { new: true }
  ).populate("students");

  if (!course) throw new Error("Course not found");
  return course;
};

// Delete Course by Teacher Email
export const deleteCourseByTeacherEmailService = async (teacherEmail) => {
  const teacher = await Teachermodel.findOne({ email: teacherEmail });
  if (!teacher) throw new Error("Teacher not found");

  const course = await Coursemodel.findOneAndDelete({ teacher: teacher._id });
  if (!course) throw new Error("Course not found");
  return course;
};