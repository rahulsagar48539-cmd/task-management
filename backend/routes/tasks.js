const express = require("express");
const router = express.Router();

const Task = require("../models/Task");
const auth = require("../middleware/auth");

// Create Task
router.post("/", auth, async (req, res) => {
  try {
    const { title, description } = req.body;

    const task = new Task({
      title,
      description,
      user: req.user.id
    });

    await task.save();

    res.status(201).json(task);

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
});

// Get All Tasks
router.get("/", auth, async (req, res) => {

  try {

    const tasks = await Task.find({
      user: req.user.id
    });

    res.json(tasks);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});

// Update Task
router.put("/:id", auth, async (req, res) => {

  try {

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(task);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});

// Delete Task
router.delete("/:id", auth, async (req, res) => {

  try {

    await Task.findByIdAndDelete(req.params.id);

    res.json({
      message: "Task Deleted"
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});

// Mark Task Completed
router.patch("/:id/complete", auth, async (req, res) => {

  try {

    const task = await Task.findById(req.params.id);

    task.status = "Completed";

    await task.save();

    res.json(task);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});

module.exports = router;