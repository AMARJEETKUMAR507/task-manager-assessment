import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import rateLimit from "express-rate-limit";

import authRouts from "../routes/auth.js";
import taskRouts from "../routes/tasks.js";


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(rateLimit({windowMs: 60*1000, max:100}));

app.use("/api/auth", authRouts);
app.use("/api/tsks", taskRouts);

const PORT = process.env.PORT || 5000;

mangoose.connect(process.env.MONGO_URL).then(() => {
  app.listen(PORT, () => console.log("server running on port" + PORT));
})
.catch(err => console.log(err));

