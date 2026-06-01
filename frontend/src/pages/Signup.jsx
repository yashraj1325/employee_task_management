import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/signup", form);
      alert("Signup successful");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="page-shell flex items-center justify-center">
      <div className="page-container max-w-xl">
        <form onSubmit={handleSignup} className="form-panel">
          <div className="card-accent bg-gradient-to-r from-sky-600 to-cyan-500" />
          <h2 className="text-3xl font-semibold text-slate-950 mb-4 text-center">Signup</h2>
          <p className="text-sm text-slate-600 text-center mb-8">
            Create an account to manage tasks and report daily progress.
          </p>

          <label className="form-label" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            className="field-input mb-4"
            required
          />

          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            className="field-input mb-4"
            required
          />

          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="field-input mb-4"
            required
          />

          <label className="form-label" htmlFor="role">
            Role
          </label>
          <select id="role" name="role" onChange={handleChange} className="field-select mb-6">
            <option value="employee">Employee</option>
            <option value="manager">Manager</option>
          </select>

          <button className="primary-button w-full mb-4">Signup</button>

          <p className="mt-3 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <span onClick={() => navigate("/")} className="font-semibold text-sky-600 hover:text-sky-700 cursor-pointer">
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
