import { UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", adminInviteCode: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await register(form);
      navigate(user.role === "admin" ? "/admin" : "/candidate", { replace: true });
    } catch (err) {
      console.error("REGISTER ERROR FULL:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="shell grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white">Create your account</h1>
          <p className="mt-2 text-sm text-slate-400">Candidates can apply immediately after registration.</p>
        </div>
        <form className="panel grid gap-4 p-6 sm:grid-cols-2" onSubmit={submit}>
          {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200 sm:col-span-2">{error}</div>}
          <div className="sm:col-span-2">
            <label className="label" htmlFor="name">Full name</label>
            <input id="name" className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" className="field" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="phone">Phone</label>
            <input id="phone" className="field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="password">Password</label>
            <input id="password" className="field" type="password" minLength="6" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </div>
          <div>
            <label className="label" htmlFor="adminInviteCode">Admin invite code</label>
            <input id="adminInviteCode" className="field" value={form.adminInviteCode} onChange={(e) => setForm({ ...form, adminInviteCode: e.target.value })} />
          </div>
          <button className="btn-primary sm:col-span-2" disabled={loading}>
            <UserPlus size={17} /> {loading ? "Creating account..." : "Register"}
          </button>
          <p className="text-center text-sm text-slate-400 sm:col-span-2">
            Already registered? <Link className="font-semibold text-brand" to="/login">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
