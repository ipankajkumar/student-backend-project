import mongoose from "mongoose";

const examschema = mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  },
  examName:{
    type:String,
    require:true
  },      
  examType:{
    type:String,
    require:true
  },                       // written / practical / viva / online
  subject:{
    type:String,
    require:true
  },                       // Subject name
  subjectCode:{
    type:String,
    require:true
  },                       // Subject code (optional but professional)
  class:{
    type:String,
    require:true
  },                       // Kis class ke liye exam hai
  section:{
    type:String,
    require:true
  },                       // Class section
  date:{
    type:Date,
    require:true
  },                       // Exam date
  startTime:{
    type:String,
    require:true
  },                       // Exam start time
  endTime:{
    type:String,
    require:true
  },                       // Exam end time
  duration:{
    type:Number,
    require:true
  },                       // Minutes me duration (auto calculate bhi ho sakta hai)
  totalMarks:{
    type:Number,
    require:true
  },                      // Maximum marks
  passingMarks:{
    type:Number,
    require:true
  },                     // Passing marks
  examiner:{
    type:String,
    require:true
  },                     // Teacher/examiner name
  roomNumber:{
    type:String,
    require:true
  },                     // Exam hall
  instructions:{
    type:String,
    require:true
  },
    createdAt: { 
      type: Date, 
      default: Date.now 
    },
});

export const exammodel = mongoose.model("Exam", examschema);
