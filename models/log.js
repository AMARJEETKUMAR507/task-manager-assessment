import mongoose from "mongoose";

const logschema = new mongoose.Schema({
  taskId: { type: mongoose.Schema.Types.ObjectId, ref: "task"},
  action: String,
  doneBy: {
    type: mongoose.Schema.Types.ObjectId, ref: "user"}

}, {timestamps: true });

export default mangoos.model("Log",logschema);