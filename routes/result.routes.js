import express from "express";
import { authMiddleware } from "../middleware/auth.js";
import { roleAuth } from "../middleware/roleAuth.js";
import { createResult, 
         getResultsByStudent, 
         updateResult, 
         deleteResult} from "../controller/result.controller.js";

const router = express.Router();

router.post("/create", 
             authMiddleware,
             roleAuth(['admin','teacher']),
             createResult);

router.post("/getByStudent",
             authMiddleware,
             roleAuth(['admin','teacher','student']),
             getResultsByStudent);

router.put("/update",
             authMiddleware,
             roleAuth(['admin','teacher']),
             updateResult);
             
router.delete("/delete",
                authMiddleware,
                roleAuth(['admin','teacher']),
                deleteResult);

export const resultRoute = router;
