import { Studentmodel } from "../models/student.mode.js";
import bcrypt from "bcrypt";

// Create Student
export const createStudentService = async (data) => {
  const {
    name,
    guardianName,
    dob,
    gender,
    email,
    password,
    phone,
    guardianContact,
    class: studentClass,
    rollNumber,
    address,
  } = data;

  const exists = await Studentmodel.findOne({ email });
  if (exists) throw new Error("Student already exists");

  const hash = await bcrypt.hash(password, 10);

  const student = new Studentmodel({
    name,
    guardianName,
    dob,
    gender,
    email,
    password: hash,
    phone,
    guardianContact,
    class: studentClass,
    rollNumber,
    address,
  });

  await student.save();
  return student;
};

// Get All Students
export const getAllStudentsService = async () => {
  return await Studentmodel.find();
};

// Get Student by Email
export const getStudentByEmailService = async (email) => {
  const student = await Studentmodel.findOne({ email }).select("-password");
  if (!student) throw new Error("Student not found");
  return student;
};

// Update Student
export const updateStudentService = async (email, updateData) => {
  if (updateData.password) {
    const salt = await bcrypt.genSalt(10);
    updateData.password = await bcrypt.hash(updateData.password, salt);
  }

  const student = await Studentmodel.findOneAndUpdate(
    { email },
    updateData,
    { new: true }
  );

  if (!student) throw new Error("Student not found");
  return student;
};

// Delete Student
export const deleteStudentService = async (email) => {
  const student = await Studentmodel.findOneAndDelete({ email });
  if (!student) throw new Error("Student not found");
  return student;
};