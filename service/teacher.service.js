import { Teachermodel } from "../models/teacher.model.js";
import bcrypt from "bcrypt";

// Create teacher
export const createTeacherService = async (data) => {
  const { name, email, password, dob, subject, gender, qualification, experience, address, phone } = data;

  const exists = await Teachermodel.findOne({ email });
  if (exists) throw new Error("Teacher already exists");

  const hash = await bcrypt.hash(password, 10);
  const teacher = new Teachermodel({
    name,
    email,
    password: hash,
    dob,
    subject,
    gender,
    qualification,
    experience,
    address,
    phone,
  });

  await teacher.save();
  return teacher;
};

// Get all teachers
export const getAllTeachersService = async () => {
  return await Teachermodel.find();
};

// Get teacher by email
export const getTeacherByEmailService = async (email) => {
  const teacher = await Teachermodel.findOne({ email }).select("-password");
  if (!teacher) throw new Error("Teacher not found");
  return teacher;
};

// Update teacher
export const updateTeacherService = async (email, updateData) => {
  if (updateData.password) {
    const salt = await bcrypt.genSalt(10);
    updateData.password = await bcrypt.hash(updateData.password, salt);
  }

  const teacher = await Teachermodel.findOneAndUpdate(
    { email },
    updateData,
    { new: true }
  );

  if (!teacher) throw new Error("Teacher not found");
  return teacher;
};

// Delete teacher
export const deleteTeacherService = async (email) => {
  const teacher = await Teachermodel.findOneAndDelete({ email });
  if (!teacher) throw new Error("Teacher not found");
  return teacher;
};