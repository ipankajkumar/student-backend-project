import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import { roleAuth } from '../middleware/roleAuth.js';
import { createCourse, 
         getAllCourses, 
         getCourseByEmail, 
         updateCourseByEmail, 
         deleteCourseByEmail } from '../controller/course.controller.js';

export const courseRoutes = express.Router();

courseRoutes.post("/create", 
                    authMiddleware, 
                    roleAuth(['admin','teacher']), 
                    createCourse);

courseRoutes.get("/getAllcourse", 
                   authMiddleware, 
                   roleAuth(['admin','teacher','student']), 
                   getAllCourses);

courseRoutes.get("/getcourse", 
                   authMiddleware, 
                   roleAuth(['admin','teacher','student']), 
                   getCourseByEmail);

courseRoutes.put("/update", 
                   authMiddleware, 
                   roleAuth(['admin','teacher']), 
                   updateCourseByEmail);

courseRoutes.delete("/delete", 
                      authMiddleware, 
                      roleAuth(['admin','teacher']), 
                      deleteCourseByEmail);
