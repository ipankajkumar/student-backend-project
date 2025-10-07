import {
  createStudentService,
  getAllStudentsService,
  getStudentByEmailService,
  updateStudentService,
  deleteStudentService } from "../service/student.service.js";

// Create Student
export const createStudent = async (req, res) => {
  try {
    const student = await createStudentService(req.body);
    res.status(201).json({ msg: "Student created successfully", student });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Get All Students
export const getAllStudents = async (req, res) => {
  try {
    const students = await getAllStudentsService();
    res.json(students);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Get Student by Email
export const getStudentByEmail = async (req, res) => {
  try {
    const student = await getStudentByEmailService(req.params.email);
    res.json(student);
  } catch (error) {
    res.status(404).json({ msg: error.message });
  }
};

// Update Student
export const updateStudent = async (req, res) => {
  try {
    const { email, ...updateData } = req.body;
    const student = await updateStudentService(email, updateData);
    res.json({ msg: "Student updated successfully", student });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Delete Student
export const deleteStudent = async (req, res) => {
  try {
    const { email } = req.body;
    const student = await deleteStudentService(email);
    res.json({ msg: `Student with email ${email} deleted successfully`, student });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};