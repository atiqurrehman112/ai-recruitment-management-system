import { MapPin, Search, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import StatusBadge from "../components/StatusBadge";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/jobs", { params: { search } });
      setJobs(data.jobs);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold text-white">Open roles</h1>
          <p className="mt-2 text-slate-400">Find the right fit and let AI review your CV against the role.</p>
        </div>
        <form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); loadJobs(); }}>
          <input className="field w-56" placeholder="Search roles" value={search} onChange={(e) => setSearch(e.target.value)} />
          <button className="btn-secondary" aria-label="Search jobs"><Search size={17} /></button>
        </form>
      </div>

      {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}
      {loading ? <div className="panel p-6 text-slate-400">Loading jobs...</div> : null}

      <div className="grid gap-4 xl:grid-cols-2">
        {jobs.map((job) => (
          <article key={job._id} className="panel p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">{job.title}</h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-400"><MapPin size={16} /> {job.location} · {job.type} · {job.experienceLevel}</p>
              </div>
              <StatusBadge status={job.status} />
            </div>
            <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-300">{job.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.requirements.slice(0, 6).map((skill) => (
                <span key={skill} className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">{skill}</span>
              ))}
            </div>
            <div className="mt-5 flex justify-end">
              <Link className="btn-primary" to={`/jobs/${job._id}/apply`}><Send size={16} /> Apply</Link>
            </div>
          </article>
        ))}
      </div>

      {!loading && jobs.length === 0 && <div className="panel p-6 text-slate-400">No open roles found.</div>}
    </section>
  );
};

export default Jobs;
