import express from "express";
import Task from "../models/task.js";
import Log from "../models/log.js";
import { auth, managerOnly } from "../middleware/auth.js";
import task from "../models/task.js";

const router = express.Router();

router.post("/". auth, managerOnly, async
  (req, res) => {
    try {
      const {title, description, assignedTo}= req.body;

      const task = await Task.create({
        title,
        description,
        assignedTo,
        crestedBy: req.user.Id
      })

      await Log.create({
        taskId: task._id,
        action:"Task crested",
        doneBy : req.user.id
      })

      res.json(task)
    } catch (error) {
      req.status(400).json({msg:error.message});
    }
  });

  router.put("/:id",auth, async (req, res) => {
    try{
      const task = await
      Task.findById(req.params.id);

      if (!task) return 
      res.status(404).json({msg:"task not found"});

      if(req.user.role !== "manager" && task.assignedTo.toString() !== req.user.id) {
        return req.status(403).json({msg:"Access Denied"});
      }

      Object.assign(task, req.body);
      await task.save();

      await Log.create({
        taskId: req.params.id,
        action:"Task Upsdated",
        doneBy:req.user.id
      });

      res.json(task);
    }catch (error){
      res.status(400).json({
        msg:error.message
      });
    }
  });

  router.delete("/:id", auth,managerOnly,async(req, res)=>{
    try {
      await
      Task.findByIdAndDelete(req.params.id);
      res.json({msg:"task Deleted"});
    } catch (error){
      res.status(400).json({msg:error.message});
    }
  });
  export default router;


