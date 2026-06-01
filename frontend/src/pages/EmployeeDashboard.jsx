import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="page-shell">
      <div className="page-container">
        <div className="page-header rounded-[28px] border border-slate-200/70 bg-white/80 p-6 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-600">Employee Portal</p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-slate-950">Employee Dashboard</h1>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Access your assigned tasks and submit daily reports in a clean, responsive workspace.
            </p>
          </div>

          <button onClick={logout} className="secondary-button bg-white text-slate-900 border border-slate-200/80 hover:bg-sky-50">
            Logout
          </button>
        </div>

        <div className="form-actions mt-8">
          <button onClick={() => navigate("/tasks")} className="primary-button">
            My Tasks
          </button>
          <button onClick={() => navigate("/daily-report")} className="secondary-button">
            Submit Daily Report
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
