import mongoose from "mongoose";

const teacherschema = mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  email: {
    type: String,
    require: true,
    unique: true,
  },
  password: {
    type: String,
    require: true,
  },
  dob: {
    type: Date,  
  },
  subject: {
    type: String,
    require: true,
  },
  gender: {
    type: String,
    enum: ["male", "female", "other"],
  },
  qualification: {
    type: String,   
  },
  experience: {
    type: Number,   
  },
  address: {
    type: String,
  },
  phone: {
    type: String,
  },
  joinedAt: {
    type: Date,
    default: Date.now,
  }
});

export const Teachermodel = mongoose.model("Teacher", teacherschema);
