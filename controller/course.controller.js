import {
  createCourseService,
  getAllCoursesService,
  getCourseByTeacherEmailService,
  updateCourseByTeacherEmailService,
  deleteCourseByTeacherEmailService } from "../service/course.service.js";

// Create Course
export const createCourse = async (req, res) => {
  try {
    const course = await createCourseService(req.body);
    res.status(201).json({ msg: "Course created successfully", course });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Get All Courses
export const getAllCourses = async (req, res) => {
  try {
    const courses = await getAllCoursesService();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Get Course by Teacher Email
export const getCourseByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const course = await getCourseByTeacherEmailService(email);
    res.json(course);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Update Course by Teacher Email
export const updateCourseByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const course = await updateCourseByTeacherEmailService(email, req.body);
    res.json({ msg: "Course updated successfully", course });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Delete Course by Teacher Email
export const deleteCourseByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    await deleteCourseByTeacherEmailService(email);
    res.json({ msg: "Course deleted successfully" });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};