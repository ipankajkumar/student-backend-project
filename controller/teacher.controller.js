import {
        createTeacherService,
        getAllTeachersService,
        getTeacherByEmailService,
        updateTeacherService,
        deleteTeacherService } from "../service/teacher.service.js";

// Create Teacher
export const createTeacher = async (req, res) => {
  try {
    const teacher = await createTeacherService(req.body);
    res.status(201).json({ msg: "Teacher created", teacher });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Get All Teachers
export const getAllTeachers = async (req, res) => {
  try {
    const teachers = await getAllTeachersService();
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Get Teacher by Email
export const getTeacherByEmail = async (req, res) => {
  try {
    const teacher = await getTeacherByEmailService(req.params.email);
    res.json(teacher);
  } catch (error) {
    res.status(404).json({ msg: error.message });
  }
};

// Update Teacher
export const updateTeacher = async (req, res) => {
  try {
    const { email, ...updateData } = req.body;
    const teacher = await updateTeacherService(email, updateData);
    res.json({ msg: "Teacher updated", teacher });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Delete Teacher
export const deleteTeacher = async (req, res) => {
  try {
    const { email } = req.body;
    const teacher = await deleteTeacherService(email);
    res.json({ msg: `Teacher with email ${email} deleted successfully`, teacher });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};