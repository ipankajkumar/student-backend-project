import {
  createExamService,
  getAllExamsService,
  getExamBySubjectCodeService,
  updateExamService,
  deleteExamService } from "../service/exam.service.js";

// Create Exam
export const createExam = async (req, res) => {
  try {
    const exam = await createExamService(req.body);
    res.status(201).json({ msg: "Exam created successfully", exam });
  } catch (error) {
    res.status(400).json({ msg: "Error creating exam", error: error.message });
  }
};

// Get All Exams
export const getAllExam = async (req, res) => {
  try {
    const exams = await getAllExamsService();
    res.json(exams);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Get Exam by Subject Code
export const getExamBySubjectCode = async (req, res) => {
  try {
    const { subjectCode } = req.body;
    const exam = await getExamBySubjectCodeService(subjectCode);
    res.json(exam);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Update Exam
export const updateExam = async (req, res) => {
  try {
    const { subjectCode, ...updateData } = req.body;
    const exam = await updateExamService(subjectCode, updateData);
    res.json({ msg: "Exam updated successfully", exam });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

// Delete Exam
export const deleteExam = async (req, res) => {
  try {
    const { subjectCode } = req.body;
    const exam = await deleteExamService(subjectCode);
    res.json({ msg: "Exam deleted successfully", exam });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};