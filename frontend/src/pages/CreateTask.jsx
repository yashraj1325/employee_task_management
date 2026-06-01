import { useState } from "react";
import API from "../services/api";

function CreateTask() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    assignedTo: "",
    deadline: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const createTask = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", form);
      alert("Task created successfully");
    } catch (error) {
      alert(error.response?.data?.message || "Task creation failed");
    }
  };

  return (
    <div className="page-shell">
      <div className="page-container max-w-2xl">
        <form onSubmit={createTask} className="form-panel">
          <div className="card-accent bg-gradient-to-r from-sky-600 to-cyan-500" />
          <h2 className="text-3xl font-semibold text-slate-950 mb-4 text-center">Create Task</h2>
          <p className="text-sm text-slate-600 text-center mb-8">
            Add a new task with a clear description, owner, and deadline for easy team tracking.
          </p>

          <label className="form-label" htmlFor="title">
            Task Title
          </label>
          <input
            id="title"
            name="title"
            placeholder="Task Title"
            onChange={handleChange}
            className="field-input mb-4"
            required
          />

          <label className="form-label" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Description"
            onChange={handleChange}
            className="field-textarea mb-4"
          />

          <label className="form-label" htmlFor="assignedTo">
            Assigned To
          </label>
          <input
            id="assignedTo"
            name="assignedTo"
            placeholder="Employee User ID"
            onChange={handleChange}
            className="field-input mb-4"
            required
          />

          <label className="form-label" htmlFor="deadline">
            Deadline
          </label>
          <input
            id="deadline"
            name="deadline"
            type="date"
            onChange={handleChange}
            className="field-input mb-6"
            required
          />

          <button className="primary-button w-full">Create</button>
        </form>
      </div>
    </div>
  );
}

export default CreateTask;
