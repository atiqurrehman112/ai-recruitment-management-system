import { CalendarPlus, CheckCircle2, Search, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../api/client";
import StatusBadge from "../components/StatusBadge";

const interviewDefaults = { scheduledAt: "", mode: "Video", location: "", notes: "" };

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const [interview, setInterview] = useState(interviewDefaults);
  const [error, setError] = useState("");
  const [loadingId, setLoadingId] = useState("");

  const loadApplications = async () => {
    const { data } = await api.get("/applications", { params: { status: filter } });
    setApplications(data.applications);
  };

  useEffect(() => {
    loadApplications().catch((err) => setError(err.message));
  }, [filter]);

  const filtered = useMemo(() => {
    const text = query.toLowerCase();
    return applications.filter((app) =>
      [app.candidateName, app.candidateEmail, app.job?.title].some((value) => value?.toLowerCase().includes(text))
    );
  }, [applications, query]);

  const updateStatus = async (id, status) => {
    setError("");
    setLoadingId(id + status);
    try {
      await api.patch(`/applications/${id}/status`, { status });
      await loadApplications();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingId("");
    }
  };

  const schedule = async (event) => {
    event.preventDefault();
    if (!selected) return;
    setError("");
    setLoadingId(selected._id + "interview");
    try {
      await api.patch(`/applications/${selected._id}/interview`, interview);
      setSelected(null);
      setInterview(interviewDefaults);
      await loadApplications();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingId("");
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-3xl font-bold text-white">Applications</h1>
          <p className="mt-2 text-slate-400">Review AI scoring, shortlist candidates, reject applications, and schedule interviews.</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 text-slate-500" size={17} />
            <input className="field pl-9" placeholder="Search candidates" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <select className="field sm:w-48" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All statuses</option>
            <option value="under_review">Under review</option>
            <option value="shortlisted">Shortlisted</option>
            <option value="rejected">Rejected</option>
            <option value="interview_scheduled">Interview scheduled</option>
          </select>
        </div>
      </div>

      {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}

      <div className="grid gap-4">
        {filtered.map((app) => (
          <article className="panel p-5" key={app._id}>
            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-lg font-semibold text-white">{app.candidateName}</h2>
                  <StatusBadge status={app.status} />
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-brand">{app.aiReview?.score || 0}% match</span>
                </div>
                <p className="mt-1 text-sm text-slate-400">{app.candidateEmail} · {app.candidatePhone || "No phone"}</p>
                <p className="mt-2 text-sm text-slate-300">{app.job?.title}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="btn-secondary" disabled={loadingId === app._id + "shortlisted"} onClick={() => updateStatus(app._id, "shortlisted")}>
                  <CheckCircle2 size={16} /> Shortlist
                </button>
                <button className="btn-danger" disabled={loadingId === app._id + "rejected"} onClick={() => updateStatus(app._id, "rejected")}>
                  <XCircle size={16} /> Reject
                </button>
                <button className="btn-primary" onClick={() => setSelected(app)}>
                  <CalendarPlus size={16} /> Interview
                </button>
              </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              <div className="rounded-lg border border-line bg-slate-950/50 p-4 lg:col-span-2">
                <h3 className="text-sm font-semibold text-white">AI summary</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{app.aiReview?.summary}</p>
              </div>
              <div className="rounded-lg border border-line bg-slate-950/50 p-4">
                <h3 className="text-sm font-semibold text-white">Recommendation</h3>
                <p className="mt-2 text-sm text-slate-300">{app.aiReview?.recommendation}</p>
              </div>
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase text-slate-500">Matched skills</p>
                <div className="flex flex-wrap gap-2">
                  {app.aiReview?.matchedSkills?.map((skill) => <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200" key={skill}>{skill}</span>)}
                </div>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold uppercase text-slate-500">Missing skills</p>
                <div className="flex flex-wrap gap-2">
                  {app.aiReview?.missingSkills?.map((skill) => <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs text-amber-200" key={skill}>{skill}</span>)}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-slate-950/80 px-4">
          <form className="panel w-full max-w-lg space-y-4 p-6" onSubmit={schedule}>
            <h2 className="text-xl font-semibold text-white">Schedule interview</h2>
            <p className="text-sm text-slate-400">{selected.candidateName} · {selected.job?.title}</p>
            <div>
              <label className="label">Date and time</label>
              <input className="field" type="datetime-local" value={interview.scheduledAt} onChange={(e) => setInterview({ ...interview, scheduledAt: e.target.value })} required />
            </div>
            <div>
              <label className="label">Mode</label>
              <select className="field" value={interview.mode} onChange={(e) => setInterview({ ...interview, mode: e.target.value })}>
                <option>Video</option><option>Phone</option><option>On-site</option>
              </select>
            </div>
            <div>
              <label className="label">Location or meeting link</label>
              <input className="field" value={interview.location} onChange={(e) => setInterview({ ...interview, location: e.target.value })} />
            </div>
            <div>
              <label className="label">Notes</label>
              <textarea className="field min-h-24" value={interview.notes} onChange={(e) => setInterview({ ...interview, notes: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2">
              <button className="btn-secondary" type="button" onClick={() => setSelected(null)}>Cancel</button>
              <button className="btn-primary" disabled={loadingId === selected._id + "interview"}>Send invite</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};

export default AdminApplications;
