import { Studentmodel } from "../models/student.mode.js";
import { Teachermodel } from "../models/teacher.model.js";
import { usermodel } from "../models/user.model.js";

export const getMyProfile = async (req, res) => {
  try {
    console.log("Email from token:", req.user.email);

    let profile;

    if (req.user.role === "student") {
      profile = await Studentmodel.findOne({ email: req.user.email });
    } 
    else if (req.user.role === "teacher") {
      profile = await Teachermodel.findOne({ email: req.user.email });
    } 
    else if (req.user.role === "admin") {
      profile = await usermodel.findOne({ email: req.user.email });
    }

    if (!profile) {
      return res.status(404).json({ msg: `${req.user.role} profile not found` });
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};