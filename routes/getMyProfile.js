import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { roleAuth } from "../middleware/roleAuth.js";
import { getMyProfile } from "../controller/getMyprofile.controller.js";

export const ProfileRoutes = express.Router();

ProfileRoutes.get("/getmyprofile", 
                    authMiddleware, 
                    roleAuth(['admin','teacher','student']), 
                    getMyProfile);
