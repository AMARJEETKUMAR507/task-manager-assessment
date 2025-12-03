import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import user from "./models/user.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const {
      name, email, password, role} = req.body;
      const hashed = await bcrypt.hash(password,10);

      const user = await user.create({
        name,
        email,
        password:hashed,
        role
      });

      res.json({
        msg:"user created successfully",userId :user_id});
  } catch (error) {
    res.status(400).json({ msg: error.message})
  }
});


router.post("/login", async (req, res) => {
  try {
    const user = await UserActivation.findOne({
      email:req.body.email});
      if(!user) return
      res.status(404).json({
        msg:"User not found"});

    const valid = await
    bcrypt.compare(req.body.password,user.password);

    if (!valid)return
    res.status(400).json({
      msg:"wrong password"});

      const token = jwt.sign(
        {id: user_id, role:user.role},
        process.env.jwt_SECRET,
        {expiresIn: "Id"}
      );

      res.json({ token, role: user.role , name: user.name});
    }catch (error){
      res.status(500).json({msg:error.message});
    }
});

export default router;
