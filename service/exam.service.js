import { exammodel } from "../models/exam.model.js";

// Create Exam
export const createExamService = async (examData) => {
  const exam = new exammodel(examData);
  await exam.save();
  return exam;
};

// Get All Exams
export const getAllExamsService = async () => {
  return await exammodel.find();
};

// Get Exam by Subject Code
export const getExamBySubjectCodeService = async (subjectCode) => {
  if (!subjectCode) throw new Error("subjectCode is required");
  const exam = await exammodel.findOne({ subjectCode: subjectCode.toUpperCase() });
  if (!exam) throw new Error("Exam not found for this subjectCode");
  return exam;
};

// Update Exam
export const updateExamService = async (subjectCode, updateData) => {
  if (!subjectCode) throw new Error("subjectCode is required");
  const exam = await exammodel.findOneAndUpdate(
    { subjectCode: subjectCode.toUpperCase() },
    updateData,
    { new: true }
  );
  if (!exam) throw new Error("Exam not found");
  return exam;
};

// Delete Exam
export const deleteExamService = async (subjectCode) => {
  if (!subjectCode) throw new Error("subjectCode is required");
  const exam = await exammodel.findOneAndDelete({ subjectCode: subjectCode.toUpperCase() });
  if (!exam) throw new Error("Exam not found");
  return exam;
};