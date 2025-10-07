import express from "express";
import { swaggerSpec, swaggerUiMiddleware } from "./config/swagger.js";
import dotenv from "dotenv";
import { connectDB } from "./config/DB.js";
import { userRoute } from "./routes/user.routes.js";
import { loginRoiute } from "./routes/login.routes.js";
import { studentRoutes } from "./routes/student.routes.js";
import { teacherRoutes } from "./routes/teacher.routes.js";
import { ProfileRoutes } from "./routes/getMyProfile.js";
import { courseRoutes } from "./routes/course.routes.js";
import { ExamRoutes } from "./routes/exam.routes.js";
import { resultRoute } from "./routes/result.routes.js";
dotenv.config();

const app = express();

app.use(express.json());

app.use("/api-docs", swaggerUiMiddleware.serve, swaggerUiMiddleware.setup(swaggerSpec));

app.use("/register",userRoute );       //create user api
app.use("/login",loginRoiute);         //login api
app.use("/student",studentRoutes);     //student api
app.use("/teacher",teacherRoutes);     //teacher api
app.use("/course", courseRoutes);      //course api
app.use("/profile", ProfileRoutes);    //getMyprofile api
app.use("/Exam",ExamRoutes );          //exam api
app.use("/result", resultRoute);       //result api

connectDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server is running on Port ${PORT}`);
});
