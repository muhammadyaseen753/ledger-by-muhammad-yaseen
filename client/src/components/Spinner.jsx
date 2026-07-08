const Spinner = ({ label = "Loading" }) => {
  return (
    <div className="flex flex-col items-center gap-3 py-10 text-ink-soft">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-accent-soft border-t-accent" />
      <p className="font-body text-sm">{label}…</p>
    </div>
  );
};

export default Spinner;
