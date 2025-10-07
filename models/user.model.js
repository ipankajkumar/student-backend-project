import mongoose from "mongoose";

const userschema = mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["student", "teacher", "admin"],
    required: true,
  },
  class: String,
  subject: String,
  createdAt: { type: Date, default: Date.now },
});

export const usermodel = mongoose.model("User", userschema);
