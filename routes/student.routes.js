import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { roleAuth } from "../middleware/roleAuth.js";
import { createStudent, 
         getAllStudents, 
         getStudentByEmail, 
         updateStudent, 
         deleteStudent } from "../controller/student.controller.js";

export const studentRoutes = express.Router();



studentRoutes.post("/create", 
                     authMiddleware, 
                     roleAuth(['admin']), 
                     createStudent);

studentRoutes.get("/getAllStudent", 
                    authMiddleware, 
                    roleAuth(['admin','teacher']), 
                    getAllStudents);



studentRoutes.get("/getStudent", 
                    authMiddleware, 
                    roleAuth(['admin','teacher','student']), 
                    getStudentByEmail);

studentRoutes.put("/updatestudent", 
                    authMiddleware, 
                    roleAuth(['admin','student']), 
                    updateStudent);

studentRoutes.delete("/deleteStudent", 
                       authMiddleware, 
                       roleAuth(['admin']), 
                       deleteStudent);
