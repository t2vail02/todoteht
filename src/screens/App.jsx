import { useEffect, useState } from "react";
import { useUser } from "../context/useUser";
import axios from "axios";
import Row from "../components/Row";

const url = import.meta.env.VITE_API_URL;

export default function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const { user } = useUser();

  useEffect(() => {
    axios.get(url).then((response) => setTasks(response.data));
  }, []);

  const addTask = () => {
    const headers = { headers: { Authorization: user.token } };
    const newTask = { description: task };

    axios.post(url + "/create", { task: newTask }, headers).then((response) => {
      setTasks([...tasks, response.data]);
      setTask("");
    });
  };

  const deleteTask = (id) => {
    const headers = { headers: { Authorization: user.token } };
    axios.delete(url + "/delete/" + id, headers).then(() => {
      setTasks(tasks.filter((t) => t.id !== id));
    });
  };

  return (
    <div>
      <h2>Todo App</h2>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="New task"
      />
      <button onClick={addTask}>Add</button>
      {tasks.map((t) => (
        <Row key={t.id} task={t} deleteTask={deleteTask} />
      ))}
    </div>
  );
}