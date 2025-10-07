import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { roleAuth } from "../middleware/roleAuth.js";
import { createExam, 
         getAllExam, 
         getExamBySubjectCode, 
         updateExam, 
         deleteExam } from "../controller/exam.controller.js";

export const ExamRoutes = express.Router();

ExamRoutes.post(
                "/createExam",
                authMiddleware,
                roleAuth(["admin", "teacher"]),
                createExam
);

ExamRoutes.get(
                "/getAllExams",
                authMiddleware,
                roleAuth(['admin','teacher']),
                getAllExam
);

ExamRoutes.get(
                "/getExamBySubjectCode",
                authMiddleware,
                roleAuth(['admin','teacher']),
                getExamBySubjectCode
);

ExamRoutes.put(
                "/UpdateExam",
                authMiddleware,
                roleAuth(['admin','teacher']),
                updateExam
);

ExamRoutes.delete(
                   "/deleteExam",
                   authMiddleware,
                   roleAuth(['admin','teacher']),
                   deleteExam
)
