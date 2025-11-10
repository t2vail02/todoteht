export default function Row({ task, deleteTask }) {
  return (
    <li>
      {task.description}
      <button className="delete-button" onClick={() => deleteTask(task.id)}>
        Delete
      </button>
    </li>
  );
}
