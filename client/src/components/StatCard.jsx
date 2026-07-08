const StatCard = ({ label, value, tone = "accent" }) => {
  const toneMap = {
    accent: "text-accent bg-accent-soft",
    sage: "text-sage bg-sage-soft",
    amber: "text-amber bg-amber-soft",
  };

  return (
    <div className="rounded-card border border-line bg-surface p-4 shadow-card">
      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">{label}</p>
      <p className={`mt-2 inline-flex rounded px-2 py-0.5 font-display text-3xl font-semibold ${toneMap[tone]}`}>
        {value}
      </p>
    </div>
  );
};

export default StatCard;
