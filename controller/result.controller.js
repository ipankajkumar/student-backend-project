import {
  createResultService,
  getResultsByStudentService,
  updateResultService,
  deleteResultService } from "../service/result.service.js";

export const createResult = async (req, res) => {
  try {
    const result = await createResultService(req.body);
    res.status(201).json({ msg: "Result created successfully", result });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const getResultsByStudent = async (req, res) => {
  try {
    const results = await getResultsByStudentService(req.body.studentEmail);
    res.json({ results });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const updateResult = async (req, res) => {
  try {
    const result = await updateResultService(
      req.body.studentEmail,
      req.body.courseCode,
      req.body
    );
    res.json({ msg: "Result updated successfully", result });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const deleteResult = async (req, res) => {
  try {
    const msg = await deleteResultService(
      req.body.studentEmail,
      req.body.courseCode
    );
    res.json(msg);
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};
