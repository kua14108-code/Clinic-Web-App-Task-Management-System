import Task from "../models/task.model.js";

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id }).populate("user");
    res.json(tasks);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, date } = req.body;
    const newTask = new Task({
      title,
      description,
      date,
      user: req.user.id,
    });
    await newTask.save();
    res.json(newTask);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask)
      return res.status(404).json({ message: "Task not found" });

    return res.sendStatus(204);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { title, description, date } = req.body;

    const taskUpdated = await Task.findOneAndUpdate(
      { _id: req.params.id },
      {
        $set: { title, description, date },
        $inc: { updatesCount: 1 },
      },
      { new: true }
    );

    return res.json(taskUpdated);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.json(task);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getTasksStats = async (req, res) => {
  try {
    const stats = await Task.aggregate([
      {
        $match: {
          user: req.user._id,
        },
      },
      {
        $group: {
          _id: null,
          totalTasks: { $sum: 1 },
          futureTasks: {
            $sum: {
              $cond: [{ $gte: ["$date", new Date()] }, 1, 0],
            },
          },
          pastTasks: {
            $sum: {
              $cond: [{ $lt: ["$date", new Date()] }, 1, 0],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalTasks: 1,
          futureTasks: 1,
          pastTasks: 1,
        },
      },
    ]);

    res.json(stats[0] || { totalTasks: 0, futureTasks: 0, pastTasks: 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
