const styles = {
  submitted: "border-slate-500 bg-slate-500/10 text-slate-200",
  under_review: "border-sky-400 bg-sky-400/10 text-sky-200",
  shortlisted: "border-emerald-400 bg-emerald-400/10 text-emerald-200",
  rejected: "border-rose-400 bg-rose-400/10 text-rose-200",
  interview_scheduled: "border-amber-400 bg-amber-400/10 text-amber-200",
  open: "border-emerald-400 bg-emerald-400/10 text-emerald-200",
  closed: "border-slate-500 bg-slate-500/10 text-slate-300"
};

const StatusBadge = ({ status }) => (
  <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${styles[status] || styles.submitted}`}>
    {String(status || "unknown").replace(/_/g, " ")}
  </span>
);

export default StatusBadge;
