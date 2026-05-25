import { ArrowLeft, FileUp, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";

const ApplyJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [form, setForm] = useState({
    candidateName: user?.name || "",
    candidateEmail: user?.email || "",
    candidatePhone: user?.phone || "",
    coverLetter: ""
  });
  const [cv, setCv] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get(`/jobs/${id}`).then(({ data }) => setJob(data.job)).catch((err) => setError(err.message));
  }, [id]);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!cv) return setError("Please attach your CV as a PDF.");
    setLoading(true);

    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, value));
      payload.append("cv", cv);
      await api.post(`/applications/jobs/${id}/apply`, payload);
      navigate("/candidate");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-6">
      <Link className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-brand" to="/jobs">
        <ArrowLeft size={16} /> Back to jobs
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <form className="panel space-y-4 p-6" onSubmit={submit}>
          <div>
            <h1 className="text-2xl font-bold text-white">Apply for {job?.title || "role"}</h1>
            <p className="mt-2 text-sm text-slate-400">Upload a PDF CV. The backend extracts the text and runs the AI review for recruiters.</p>
          </div>
          {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Name</label>
              <input className="field" value={form.candidateName} onChange={(e) => setForm({ ...form, candidateName: e.target.value })} required />
            </div>
            <div>
              <label className="label">Email</label>
              <input className="field" type="email" value={form.candidateEmail} onChange={(e) => setForm({ ...form, candidateEmail: e.target.value })} required />
            </div>
          </div>
          <div>
            <label className="label">Phone</label>
            <input className="field" value={form.candidatePhone} onChange={(e) => setForm({ ...form, candidatePhone: e.target.value })} />
          </div>
          <div>
            <label className="label">Cover letter</label>
            <textarea className="field min-h-32" value={form.coverLetter} onChange={(e) => setForm({ ...form, coverLetter: e.target.value })} />
          </div>
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-line bg-slate-950/60 p-6 text-center hover:border-brand">
            <FileUp className="mb-2 text-brand" />
            <span className="text-sm font-semibold text-white">{cv ? cv.name : "Upload CV PDF"}</span>
            <span className="mt-1 text-xs text-slate-500">Maximum size 5MB</span>
            <input className="hidden" type="file" accept="application/pdf" onChange={(e) => setCv(e.target.files?.[0])} />
          </label>
          <button className="btn-primary w-full" disabled={loading}>
            <Send size={17} /> {loading ? "Submitting and reviewing..." : "Submit application"}
          </button>
        </form>

        <aside className="panel h-fit p-6">
          <h2 className="text-lg font-semibold text-white">{job?.title || "Loading role..."}</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">{job?.description}</p>
          <div className="mt-5 space-y-2">
            {job?.requirements?.map((skill) => (
              <div key={skill} className="rounded-md bg-slate-900 px-3 py-2 text-sm text-slate-300">{skill}</div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default ApplyJob;
