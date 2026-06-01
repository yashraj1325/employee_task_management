import { useEffect, useState } from "react";
import API from "../services/api";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  const getTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    getTasks();
  }, []);

  const updateStatus = async (id, status) => {
    await API.put(`/tasks/${id}/status`, { status });
    alert("Status updated");
    getTasks();
  };

  const getStatusClass = (status) => {
    if (status === "pending") return "status-badge status-pending";
    if (status === "in-progress") return "status-badge status-in-progress";
    if (status === "completed") return "status-badge status-completed";
    return "status-badge bg-slate-100 text-slate-700";
  };

  return (
    <div className="page-shell">
      <div className="page-container">
        <div className="page-header rounded-[28px] border border-slate-200/70 bg-white/80 p-6 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-600">Task Overview</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-slate-950">Tasks</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Review work items with clean status badges, deadlines, and quick update controls.
            </p>
          </div>
        </div>

        <div className="grid gap-5 mt-8">
          {tasks.map((task) => (
            <div key={task.id} className="task-card">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">{task.title}</h2>
                    <p className="mt-2 text-sm text-slate-600">{task.description}</p>
                  </div>
                  <span className={getStatusClass(task.status)}>{task.status.replace("-", " ")}</span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 sm:items-center">
                  <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">Deadline:</span> {task.deadline}
                  </div>

                  <div>
                    <label className="form-label" htmlFor={`status-${task.id}`}>
                      Update Status
                    </label>
                    <select
                      id={`status-${task.id}`}
                      value={task.status}
                      onChange={(e) => updateStatus(task.id, e.target.value)}
                      className="field-select"
                    >
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TaskList;
