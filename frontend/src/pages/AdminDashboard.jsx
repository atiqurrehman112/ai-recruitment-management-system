import { BriefcaseBusiness, CalendarClock, ClipboardList, UsersRound } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import api from "../api/client";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [reports, setReports] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.get("/applications"), api.get("/reports")])
      .then(([apps, stats]) => {
        setApplications(apps.data.applications);
        setReports(stats.data);
      })
      .catch((err) => setError(err.message));
  }, []);

  const recent = useMemo(() => applications.slice(0, 6), [applications]);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Hiring dashboard</h1>
        <p className="mt-2 text-slate-400">Live pipeline summary for jobs, candidates, and AI review quality.</p>
      </div>
      {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BriefcaseBusiness} label="Open jobs" value={reports?.totals?.openJobs || 0} />
        <StatCard icon={ClipboardList} label="Applications" value={reports?.totals?.totalApplications || 0} />
        <StatCard icon={UsersRound} label="Candidates" value={reports?.totals?.totalUsers || 0} />
        <StatCard icon={CalendarClock} label="Avg. AI score" value={`${reports?.totals?.averageScore || 0}%`} />
      </div>

      <div className="panel overflow-hidden">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-semibold text-white">Recent applications</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-slate-950/60 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Candidate</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Score</th>
                <th className="px-4 py-3">Recommendation</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {recent.map((app) => (
                <tr key={app._id}>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-white">{app.candidateName}</p>
                    <p className="text-xs text-slate-500">{app.candidateEmail}</p>
                  </td>
                  <td className="px-4 py-4 text-slate-300">{app.job?.title}</td>
                  <td className="px-4 py-4 text-slate-200">{app.aiReview?.score || 0}%</td>
                  <td className="px-4 py-4 text-slate-300">{app.aiReview?.recommendation}</td>
                  <td className="px-4 py-4"><StatusBadge status={app.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
