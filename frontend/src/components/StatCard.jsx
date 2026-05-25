const StatCard = ({ icon: Icon, label, value, hint }) => (
  <div className="panel p-5">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm text-slate-400">{label}</p>
        <p className="mt-2 text-3xl font-bold text-white">{value}</p>
        {hint && <p className="mt-2 text-xs text-slate-500">{hint}</p>}
      </div>
      {Icon && (
        <span className="grid h-10 w-10 place-items-center rounded-md bg-slate-900 text-brand">
          <Icon size={20} />
        </span>
      )}
    </div>
  </div>
);

export default StatCard;
