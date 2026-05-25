import { BriefcaseBusiness, LogIn } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(form);
      navigate(user.role === "admin" ? "/admin" : "/candidate", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shell grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-lg bg-brand text-slate-950">
            <BriefcaseBusiness size={28} />
          </div>
          <h1 className="text-3xl font-bold text-white">AI Recruitment</h1>
          <p className="mt-2 text-sm text-slate-400">Sign in to manage hiring or track applications.</p>
        </div>

        <form className="panel space-y-4 p-6" onSubmit={submit}>
          {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" className="field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input id="password" className="field" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>
          <button className="btn-primary w-full" disabled={loading}>
            <LogIn size={17} /> {loading ? "Signing in..." : "Sign in"}
          </button>
          <p className="text-center text-sm text-slate-400">
            New candidate? <Link className="font-semibold text-brand" to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
