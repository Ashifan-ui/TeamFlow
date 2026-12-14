
import { useEffect, useState } from "react";
import API from "../services/api";

function MyTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMyTasks = async () => {
    try {
      const response = await API.get("/tasks/my-tasks");
      setTasks(response.data.tasks);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load your tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyTasks();
  }, []);

  const updateStatus = async (taskId, status) => {
    try {
      await API.put(`/tasks/${taskId}`, { status });
      await fetchMyTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update task status."
      );
    }
  };

  if (loading) {
    return <p>Loading your tasks...</p>;
  }

  return (
    <div className="my-tasks-page">
      <h1>My Tasks</h1>
      <p>View and manage the tasks assigned to you.</p>

      {error && <p className="error-message">{error}</p>}

      {tasks.length === 0 ? (
        <p>No tasks have been assigned to you yet.</p>
      ) : (
        <div className="my-tasks-list">
          {tasks.map((task) => (
            <div className="my-task-card" key={task._id}>
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>
                <strong>Team:</strong> {task.team?.name || "N/A"}
              </p>

              <p>
                <strong>Priority:</strong> {task.priority}
              </p>

              <p>
                <strong>Assigned by:</strong>{" "}
                {task.createdBy?.name || "N/A"}
              </p>

              <label htmlFor={`status-${task._id}`}>
                Task status:
              </label>

              <select
                id={`status-${task._id}`}
                value={task.status}
                onChange={(e) =>
                  updateStatus(task._id, e.target.value)
                }
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyTasks;
