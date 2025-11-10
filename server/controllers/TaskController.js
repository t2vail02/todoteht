import { selectAllTasks } from "../models/Task.js";
import { ApiError } from "../helper/ApiError.js";
import { insertTask, removeTask } from "../models/Task.js";

const getTasks = async (req, res, next) => {
  try {
    const result = await selectAllTasks();
    return res.status(200).json(result.rows || []);
  } catch (error) {
    return next(error);
  }
};

const postTask = async (req, res, next) => {
  const { task } = req.body;
  try {
    if (!task || !task.description || task.description.trim().length === 0) {
      return next(new ApiError("Task description is required", 400));
    }
    const newTask = await insertTask(task.description);
    return res
      .status(201)
      .json({ id: newTask.id, description: newTask.description });
  } catch (error) {
    return next(error);
  }
};

const deleteTask = async (req, res, next) => {
  const { id } = req.params;

  try {
    const result = await removeTask(id);
    if (!result) {
      return next(new ApiError("Task not found", 400));
    }

    return res.status(200).json({ id });
  } catch {
    return next(error);
  }
};
export { getTasks, postTask, deleteTask };
