import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function ManagerDashboard() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState({});

  useEffect(() => {
    API.get("/dashboard/summary")
      .then((res) => setSummary(res.data))
      .catch(() => alert("Error loading dashboard"));
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="page-shell">
      <div className="page-container">
        <div className="page-header rounded-[28px] border border-slate-200/70 bg-white/80 p-6 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-600">Manager Suite</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-slate-950">Manager Dashboard</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Track team performance, manage tasks, and review reports in a modern corporate dashboard.
            </p>
          </div>

          <button onClick={logout} className="secondary-button bg-white text-slate-900 border border-slate-200/80 hover:bg-sky-50">
            Logout
          </button>
        </div>

        <div className="grid gap-5 mt-8 md:grid-cols-4">
          <div className="dashboard-card">
            <div className="card-accent bg-gradient-to-r from-indigo-600 to-sky-500" />
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Users</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{summary.totalUsers ?? 0}</p>
          </div>

          <div className="dashboard-card">
            <div className="card-accent bg-gradient-to-r from-sky-600 via-cyan-500 to-sky-400" />
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Tasks</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{summary.totalTasks ?? 0}</p>
          </div>

          <div className="dashboard-card">
            <div className="card-accent bg-gradient-to-r from-indigo-600 via-sky-500 to-cyan-400" />
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Reports</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{summary.totalReports ?? 0}</p>
          </div>

          <div className="dashboard-card">
            <div className="card-accent bg-gradient-to-r from-cyan-600 via-sky-500 to-indigo-400" />
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Completed</p>
            <p className="mt-4 text-3xl font-semibold text-slate-900">{summary.completedTasks ?? 0}</p>
          </div>
        </div>

        <div className="form-actions mt-8">
          <button onClick={() => navigate("/create-task")} className="primary-button">
            Create Task
          </button>
          <button onClick={() => navigate("/tasks")} className="secondary-button">
            View Tasks
          </button>
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard;
