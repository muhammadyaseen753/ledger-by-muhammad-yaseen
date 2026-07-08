import { NotebookPen } from "lucide-react";

const EmptyState = ({ title, hint }) => (
  <div className="flex flex-col items-center gap-2 rounded-card border border-dashed border-line bg-surface py-14 text-center">
    <NotebookPen className="h-8 w-8 text-ink-soft" strokeWidth={1.5} />
    <p className="font-display text-base font-semibold text-ink">{title}</p>
    <p className="max-w-xs text-sm text-ink-soft">{hint}</p>
  </div>
);

export default EmptyState;
