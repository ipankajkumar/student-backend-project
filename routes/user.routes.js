import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { roleAuth } from "../middleware/roleAuth.js";
import { createUser, 
         getAllUsers, 
         updateUser, 
         deleteUser, 
         getUserByEmail } from "../controller/user.controller.js";


export const userRoute = express.Router();

userRoute.post("/createUser", 
                 authMiddleware,
                 roleAuth(['admin']), 
                 createUser);

userRoute.get("/getAllusers", 
                authMiddleware,
                roleAuth(['admin']), 
                getAllUsers);

userRoute.get("/getUsersByemail", 
                authMiddleware,
                roleAuth(['admin']), 
                getUserByEmail);

userRoute.put("/updateUser", 
                authMiddleware, 
                roleAuth(['admin']), 
                updateUser);

userRoute.delete("/deleteUser",
                   authMiddleware,
                   roleAuth(['admin']), 
                   deleteUser);

