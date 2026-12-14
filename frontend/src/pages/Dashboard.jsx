import { useEffect, useState } from "react";
import {
  Users,
  CheckSquare,
  CheckCircle,
  Clock,
  Plus
} from "lucide-react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import TaskList from "../components/TaskList";
import MyTasks from "./MyTasks";

function Dashboard() {
  const navigate = window.location;
  const [activePage, setActivePage] = useState("Dashboard");
  const [teams, setTeams] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    team: "",
    priority: "medium"
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const teamResponse = await API.get("/teams");
      const teamList = teamResponse.data.teams || [];
      setTeams(teamList);

      const taskResponses = await Promise.all(
        teamList.map((team) =>
          API.get(`/tasks/team/${team._id}`)
        )
      );

      const allTasks = taskResponses.flatMap(
        (response) => response.data.tasks || []
      );

      setTasks(allTasks);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", taskForm);
      setTaskForm({
        title: "",
        description: "",
        team: "",
        priority: "medium"
      });
      setShowTaskForm(false);
      fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create task."
      );
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await API.delete(`/tasks/${taskId}`);
      fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to delete task."
      );
    }
  };

  const handleStatusChange = async (taskId, status) => {
    try {
      await API.put(`/tasks/${taskId}`, { status });
      fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update task."
      );
    }
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status !== "completed"
  ).length;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  if (loading) {
    return <p style={{ padding: "30px" }}>Loading TeamFlow...</p>;
  }

  return (
    <div className="dashboard-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="dashboard-main">
        <Header title={activePage} />

        {error && <p className="error">{error}</p>}

        {activePage === "Dashboard" && (
          <>
            <section className="stats-grid">
              <StatCard
                title="Total Teams"
                value={teams.length}
                icon={Users}
                color="#6366f1"
                description="Your team workspaces"
              />

              <StatCard
                title="Total Tasks"
                value={tasks.length}
                icon={CheckSquare}
                color="#0ea5e9"
                description="All team tasks"
              />

              <StatCard
                title="Completed"
                value={completedTasks}
                icon={CheckCircle}
                color="#10b981"
                description="Finished tasks"
              />

              <StatCard
                title="Pending"
                value={pendingTasks}
                icon={Clock}
                color="#f59e0b"
                description="Tasks in progress"
              />
            </section>

            <section className="dashboard-section">
              <div className="section-heading">
                <div>
                  <h2>Recent Tasks</h2>
                  <p>Track your team's latest work.</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setShowTaskForm(true)}
                >
                  <Plus size={18} />
                  Add Task
                </button>
              </div>

              {showTaskForm && (
                <form
                  className="task-form"
                  onSubmit={handleCreateTask}
                >
                  <input
                    type="text"
                    placeholder="Task title"
                    value={taskForm.title}
                    onChange={(e) =>
                      setTaskForm({
                        ...taskForm,
                        title: e.target.value
                      })
                    }
                    required
                  />

                  <input
                    type="text"
                    placeholder="Description"
                    value={taskForm.description}
                    onChange={(e) =>
                      setTaskForm({
                        ...taskForm,
                        description: e.target.value
                      })
                    }
                  />

                  <select
                    value={taskForm.team}
                    onChange={(e) =>
                      setTaskForm({
                        ...taskForm,
                        team: e.target.value
                      })
                    }
                    required
                  >
                    <option value="">Select a team</option>
                    {teams.map((team) => (
                      <option key={team._id} value={team._id}>
                        {team.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={taskForm.priority}
                    onChange={(e) =>
                      setTaskForm({
                        ...taskForm,
                        priority: e.target.value
                      })
                    }
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                  </select>

                  <button type="submit" className="primary-button">
                    Save Task
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowTaskForm(false)}
                  >
                    Cancel
                  </button>
                </form>
              )}

              <TaskList
                tasks={tasks}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
              />
            </section>
          </>
        )}

        {activePage === "Teams" && (
          <section className="dashboard-section">
            <h2>My Teams</h2>
            {teams.map((team) => (
              <div className="team-card" key={team._id}>
                <h3>{team.name}</h3>
                <p>{team.description}</p>
              </div>
            ))}
          </section>
        )}

        {activePage === "Tasks" && (
          <section className="dashboard-section">
            <h2>All Tasks</h2>
            <TaskList
              tasks={tasks}
              onDelete={handleDeleteTask}
              onStatusChange={handleStatusChange}
            />
          </section>
        )}
        {activePage === "My Tasks" && (
          <MyTasks />
        )}

        {activePage === "Settings" && (
          <section className="dashboard-section">
            <h2>Settings</h2>
            <p>Manage your TeamFlow account.</p>
            <button
              className="primary-button"
              onClick={handleLogout}
            >
              Logout
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

export default Dashboard;