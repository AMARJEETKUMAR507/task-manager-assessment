import mongoose from "mongoose";

const taskSchema = new mangoose.schema({
  title: String,
  description: String,
  assignedTo: {
    type:mongoose.schema.Types.objectId, ref: "User"},
    createdBy : {
      type: mangoose.schema.Types.objectId, ref:"User"},
    status :{
      type: String, enum:["pending", "in-progress", "done"], default:"pending"}
}, {timestamps:true});

export default mongoose.model("Task",taskSchema);