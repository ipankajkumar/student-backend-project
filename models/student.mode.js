import mongoose, { now } from "mongoose";

const studentschema = mongoose.Schema({
  name: {
    type: String,
    require: true,
  },
  guardianName: {
    type: String,   
  },
  dob: {
    type: Date,
  },
  gender: {
    type: String,
    enum: ["male", "female", "other"],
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
  phone: {
    type: String,
  },
  guardianContact: {
    type: String,   
  },
  class: {
    type: String,
    require: true,
  },
  rollNumber: {
  type: String,
  unique: true,
  sparse: true, 
  default: function () {
    return `TEMP-${Date.now()}`;
  }
},

  address: {
    type: String,
  },
  admissionDate: {
    type: Date,
    default: Date.now,
  },
  
});

export const Studentmodel = mongoose.model("Student", studentschema);
