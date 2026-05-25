import { BriefcaseBusiness, Plus, Save } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/client";
import StatusBadge from "../components/StatusBadge";

const emptyJob = {
  title: "",
  location: "",
  type: "Full-time",
  experienceLevel: "Mid",
  salaryRange: "",
  description: "",
  requirements: "",
  status: "open"
};

const AdminJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(emptyJob);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadJobs = async () => {
    const { data } = await api.get("/jobs", { params: { status: "all" } });
    setJobs(data.jobs);
  };

  useEffect(() => {
    loadJobs().catch((err) => setError(err.message));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (editingId) {
        await api.put(`/jobs/${editingId}`, form);
      } else {
        await api.post("/jobs", form);
      }
      setForm(emptyJob);
      setEditingId(null);
      await loadJobs();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const editJob = (job) => {
    setEditingId(job._id);
    setForm({ ...job, requirements: job.requirements.join("\n") });
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Job posts</h1>
        <p className="mt-2 text-slate-400">Create and maintain roles candidates can apply for.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <form className="panel space-y-4 p-5" onSubmit={submit}>
          <div className="flex items-center gap-2">
            {editingId ? <Save className="text-brand" /> : <Plus className="text-brand" />}
            <h2 className="font-semibold text-white">{editingId ? "Edit job" : "Post a job"}</h2>
          </div>
          {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}
          <div>
            <label className="label">Title</label>
            <input className="field" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            <div>
              <label className="label">Location</label>
              <input className="field" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
            </div>
            <div>
              <label className="label">Salary range</label>
              <input className="field" value={form.salaryRange} onChange={(e) => setForm({ ...form, salaryRange: e.target.value })} />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
            <select className="field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Internship</option><option>Remote</option>
            </select>
            <select className="field" value={form.experienceLevel} onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}>
              <option>Entry</option><option>Mid</option><option>Senior</option><option>Lead</option>
            </select>
            <select className="field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="open">Open</option><option value="closed">Closed</option>
            </select>
          </div>
          <div>
            <label className="label">Description</label>
            <textarea className="field min-h-28" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </div>
          <div>
            <label className="label">Requirements</label>
            <textarea className="field min-h-24" value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} placeholder="One per line or comma-separated" />
          </div>
          <div className="flex gap-2">
            <button className="btn-primary flex-1" disabled={loading}>{loading ? "Saving..." : "Save job"}</button>
            {editingId && <button className="btn-secondary" type="button" onClick={() => { setEditingId(null); setForm(emptyJob); }}>Cancel</button>}
          </div>
        </form>

        <div className="grid gap-4">
          {jobs.map((job) => (
            <article className="panel p-5" key={job._id}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-md bg-slate-900 text-brand"><BriefcaseBusiness size={19} /></span>
                  <div>
                    <h2 className="font-semibold text-white">{job.title}</h2>
                    <p className="mt-1 text-sm text-slate-400">{job.location} · {job.type} · {job.experienceLevel}</p>
                  </div>
                </div>
                <StatusBadge status={job.status} />
              </div>
              <p className="mt-4 line-clamp-2 text-sm text-slate-300">{job.description}</p>
              <div className="mt-4 flex justify-end">
                <button className="btn-secondary" onClick={() => editJob(job)}>Edit</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdminJobs;
