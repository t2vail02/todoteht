import { pool } from "../helper/db.js";

const selectAllTasks = async () => {
  return await pool.query("SELECT * FROM task");
};

const insertTask = async (description) => {
  const result = await pool.query(
    "insert into task (description) values ($1) returning *",
    [description]
  );
  return result.rows[0];
}

const removeTask = async (id) => {
  const result = await pool.query("delete from task WHERE id = $1 RETURNING *", [id]);
  return result.rows[0]
};

export { selectAllTasks, insertTask, removeTask };
