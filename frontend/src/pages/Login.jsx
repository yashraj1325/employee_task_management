import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "manager") {
        navigate("/manager");
      } else {
        navigate("/employee");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="page-shell flex items-center justify-center">
      <div className="page-container max-w-xl">
        <form onSubmit={handleLogin} className="form-panel">
          <div className="card-accent bg-gradient-to-r from-sky-600 to-cyan-500" />
          <h2 className="text-3xl font-semibold text-slate-950 mb-4 text-center">Login</h2>
          <p className="text-sm text-slate-600 text-center mb-8">
            Secure access to the employee task and reporting platform.
          </p>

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
            className="field-input mb-6"
            required
          />

          <button className="primary-button w-full mb-4">Login</button>

          <p className="mt-3 text-center text-sm text-slate-600">
            New user?{' '}
            <span onClick={() => navigate("/signup")} className="font-semibold text-sky-600 hover:text-sky-700 cursor-pointer">
              Signup
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
