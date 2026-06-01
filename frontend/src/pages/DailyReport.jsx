import { useState } from "react";
import API from "../services/api";

function DailyReport() {
  const [form, setForm] = useState({
    workSummary: "",
    blockers: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitReport = async (e) => {
    e.preventDefault();

    try {
      await API.post("/reports", form);
      alert("Report submitted");
    } catch (error) {
      alert("Report submission failed");
    }
  };

  return (
    <div className="page-shell">
      <div className="page-container max-w-2xl">
        <form onSubmit={submitReport} className="form-panel">
          <div className="card-accent bg-gradient-to-r from-sky-600 to-cyan-500" />
          <h2 className="text-3xl font-semibold text-slate-950 mb-4 text-center">Daily Work Report</h2>
          <p className="text-sm text-slate-600 text-center mb-8">
            Capture your daily progress with a streamlined report form.
          </p>

          <label className="form-label" htmlFor="workSummary">
            Work Summary
          </label>
          <textarea
            id="workSummary"
            name="workSummary"
            placeholder="Work Summary"
            onChange={handleChange}
            className="field-textarea mb-4"
            required
          />

          <label className="form-label" htmlFor="blockers">
            Blockers
          </label>
          <textarea
            id="blockers"
            name="blockers"
            placeholder="Blockers"
            onChange={handleChange}
            className="field-textarea mb-4"
          />

          <label className="form-label" htmlFor="date">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            onChange={handleChange}
            className="field-input mb-6"
            required
          />

          <button className="primary-button w-full">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default DailyReport;
