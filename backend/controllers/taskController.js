const Task = require("../models/Task");

const createTask = async (req, res) => {

    try {

        const task = await Task.create({

            title: req.body.title,
            description: req.body.description,
            dueDate: req.body.dueDate,
            project: req.body.project,
            user: req.user.id

        });

        res.json(task);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const getTasks = async (req, res) => {

    try {

        const tasks = await Task.find({
            user: req.user.id
        });

        res.json(tasks);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const updateTask = async (req, res) => {

    try {

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(task);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task Not Found",
      });
    }

    await task.deleteOne();

    res.json({
      success: true,
      message: "Task Deleted Successfully",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};