import { usermodel } from "../models/user.model.js";
import { Teachermodel } from "../models/teacher.model.js";
import { Studentmodel } from "../models/student.mode.js";
import bcrypt from "bcrypt";

  export const createUserService = async (userData) => {
    const { username, email, password, role, ...extra } = userData;

    const existingUser = await usermodel.findOne({ email });
    if (existingUser) throw new Error("User already exists");

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new usermodel({ username, email, password: hashedPassword, role });
    await user.save();

    if (role === "teacher") {
      await Teachermodel.create({ name: username, email, password: hashedPassword, ...extra });
    }
    if (role === "student") {
      await Studentmodel.create({ name: username, email, password: hashedPassword, ...extra });
    }

    return user;
  };

//Get All Users
export const getAllUsersService = async () => {
  return await usermodel.find();
};

//Get User by Email
export const getUserByEmailService = async (email) => {
  const user = await usermodel.findOne({ email });
  if (!user) throw new Error("User not found");
  return user;
};

//Update User (by email)
export const updateUserService = async (email, updateData) => {
  const user = await usermodel.findOne({ email });
  if (!user) throw new Error("User not found");

  if (updateData.password) {
    updateData.password = await bcrypt.hash(updateData.password, 10);
  }

  Object.assign(user, updateData);
  await user.save();

  // Update Teacher/Student collection if role exists
  if (user.role === "teacher") {
    const teacher = await Teachermodel.findOne({ email });
    if (teacher) Object.assign(teacher, updateData);
    await teacher.save();
  }
  if (user.role === "student") {
    const student = await Studentmodel.findOne({ email });
    if (student) Object.assign(student, updateData);
    await student.save();
  }

  return user;
};

//Delete User (by email)
export const deleteUserService = async (email) => {
  const user = await usermodel.findOneAndDelete({ email });
  if (!user) throw new Error("User not found");

  if (user.role === "teacher") {
    await Teachermodel.findOneAndDelete({ email });
  }
  if (user.role === "student") {
    await Studentmodel.findOneAndDelete({ email });
  }

  return { msg: "User deleted successfully" };
};