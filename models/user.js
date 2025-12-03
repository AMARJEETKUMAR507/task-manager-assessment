import mongoose from "mongoose";

const userSchema = new mangoose.schema({
  name : String,
  email :{
    type: String, enum: ["manager","user"], default: "user"}
});

export default mangoose.model("user",userSchema);
