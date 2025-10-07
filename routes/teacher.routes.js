import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { roleAuth } from "../middleware/roleAuth.js";
import { createTeacher, 
         getAllTeachers, 
         getTeacherByEmail, 
         updateTeacher, 
         deleteTeacher } from "../controller/teacher.controller.js";

export const teacherRoutes = express.Router();

teacherRoutes.post("/create",
                     authMiddleware, 
                     roleAuth(['admin']), 
                     createTeacher);

teacherRoutes.get("/getallteacher", 
                    authMiddleware, 
                    roleAuth(['admin']), 
                    getAllTeachers);

teacherRoutes.get("/getteacher", 
                    authMiddleware, 
                    roleAuth(['admin','teacher']), 
                    getTeacherByEmail);

teacherRoutes.put("/updateteacher", 
                    authMiddleware, 
                    roleAuth(['admin']), 
                    updateTeacher);

teacherRoutes.delete("/deleteteacher", 
                       authMiddleware, 
                       roleAuth(['admin']),
                       deleteTeacher);
