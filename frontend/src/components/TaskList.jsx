import { Calendar, Trash2 } from "lucide-react";

function TaskList({ tasks, onDelete, onStatusChange }) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks yet</h3>
        <p>Create your first task to get started.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-item" key={task._id}>
          <div className="task-info">
            <h3>{task.title}</h3>
            <p>{task.description || "No description"}</p>

            <div className="task-meta">
              <span className={`priority ${task.priority}`}>
                {task.priority}
              </span>

              {task.dueDate && (
                <span className="task-date">
                  <Calendar size={14} />
                  {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>

          <div className="task-actions">
            <select
              value={task.status}
              onChange={(e) =>
                onStatusChange(task._id, e.target.value)
              }
              aria-label={`Status for ${task.title}`}
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <button
              className="delete-task"
              onClick={() => onDelete(task._id)}
              aria-label={`Delete ${task.title}`}
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;