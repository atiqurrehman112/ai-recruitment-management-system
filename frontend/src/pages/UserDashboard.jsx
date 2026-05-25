import { CalendarClock, Gauge, ListChecks } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/client";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";

const UserDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/applications/me").then(({ data }) => setApplications(data.applications)).catch((err) => setError(err.message));
  }, []);

  const averageScore = applications.length
    ? Math.round(applications.reduce((sum, app) => sum + (app.aiReview?.score || 0), 0) / applications.length)
    : 0;

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">My applications</h1>
        <p className="mt-2 text-slate-400">Track your submitted roles, AI match score, and interview status.</p>
      </div>
      {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={ListChecks} label="Applications" value={applications.length} />
        <StatCard icon={Gauge} label="Average score" value={`${averageScore}%`} />
        <StatCard icon={CalendarClock} label="Interviews" value={applications.filter((app) => app.status === "interview_scheduled").length} />
      </div>
      <div className="panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-slate-950/60 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">AI score</th>
                <th className="px-4 py-3">Recommendation</th>
                <th className="px-4 py-3">Interview</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {applications.map((app) => (
                <tr key={app._id}>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-white">{app.job?.title}</p>
                    <p className="text-xs text-slate-500">{app.job?.location}</p>
                  </td>
                  <td className="px-4 py-4"><StatusBadge status={app.status} /></td>
                  <td className="px-4 py-4 text-slate-200">{app.aiReview?.score || 0}%</td>
                  <td className="px-4 py-4 text-slate-300">{app.aiReview?.recommendation}</td>
                  <td className="px-4 py-4 text-slate-400">
                    {app.interview?.scheduledAt ? new Date(app.interview.scheduledAt).toLocaleString() : "Not scheduled"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default UserDashboard;
