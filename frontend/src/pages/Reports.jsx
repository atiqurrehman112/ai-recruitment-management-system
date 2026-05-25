import { BarChart3, BriefcaseBusiness, Gauge, UsersRound } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../api/client";
import StatCard from "../components/StatCard";

const Reports = () => {
  const [reports, setReports] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/reports").then(({ data }) => setReports(data)).catch((err) => setError(err.message));
  }, []);

  const statusBreakdown = reports?.statusBreakdown || {};
  const statusEntries = Object.entries(statusBreakdown);
  const maxStatus = Math.max(...statusEntries.map(([, count]) => count), 1);

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Reports</h1>
        <p className="mt-2 text-slate-400">Recruiting statistics across jobs, pipeline status, and AI scores.</p>
      </div>
      {error && <div className="rounded-md border border-rose-400/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</div>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={BriefcaseBusiness} label="Total jobs" value={reports?.totals?.totalJobs || 0} />
        <StatCard icon={UsersRound} label="Candidates" value={reports?.totals?.totalUsers || 0} />
        <StatCard icon={BarChart3} label="Applications" value={reports?.totals?.totalApplications || 0} />
        <StatCard icon={Gauge} label="Average score" value={`${reports?.totals?.averageScore || 0}%`} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="panel p-5">
          <h2 className="font-semibold text-white">Pipeline status</h2>
          <div className="mt-5 space-y-4">
            {statusEntries.map(([status, count]) => (
              <div key={status}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="capitalize text-slate-300">{status.replace(/_/g, " ")}</span>
                  <span className="text-slate-500">{count}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-800">
                  <div className="h-2 rounded-full bg-brand" style={{ width: `${(count / maxStatus) * 100}%` }} />
                </div>
              </div>
            ))}
            {statusEntries.length === 0 && <p className="text-sm text-slate-500">No applications yet.</p>}
          </div>
        </div>

        <div className="panel p-5">
          <h2 className="font-semibold text-white">Top roles by applications</h2>
          <div className="mt-5 space-y-3">
            {reports?.jobApplicationCounts?.map((job) => (
              <div className="rounded-lg border border-line bg-slate-950/50 p-4" key={job._id}>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-white">{job.title}</span>
                  <span className="text-sm text-brand">{job.count} apps</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">Average score {job.averageScore || 0}%</p>
              </div>
            ))}
            {!reports?.jobApplicationCounts?.length && <p className="text-sm text-slate-500">No role data available.</p>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reports;
