import { Calendar, CheckCircle2, Circle, Pencil, Trash2 } from "lucide-react";

const priorityTab = {
  High: "#E4483F",
  Medium: "#F5A524",
  Low: "#1F9D6B",
};

const priorityBadge = {
  High: "bg-rose-soft text-rose",
  Medium: "bg-amber-soft text-amber",
  Low: "bg-sage-soft text-sage",
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
};

const isOverdue = (dateStr, status) => {
  if (status === "Completed") return false;
  return new Date(dateStr) < new Date(new Date().toDateString());
};

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div
      className="ledger-card rounded-card border border-line bg-surface p-4 shadow-card transition hover:shadow-md"
      style={{ "--tab-color": priorityTab[task.priority] }}
    >
      <div className="flex items-start justify-between gap-3">
        <button
          onClick={() => onToggle(task)}
          className="mt-0.5 shrink-0 text-ink-soft transition hover:text-sage"
          aria-label={task.status === "Completed" ? "Mark as pending" : "Mark as complete"}
        >
          {task.status === "Completed" ? (
            <CheckCircle2 className="h-5 w-5 text-sage" />
          ) : (
            <Circle className="h-5 w-5" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <h3
            className={`font-display text-base font-semibold ${
              task.status === "Completed" ? "text-ink-soft line-through" : "text-ink"
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 text-sm text-ink-soft">{task.description}</p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium ${priorityBadge[task.priority]}`}>
              {task.priority}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] ${
                overdue ? "bg-rose-soft text-rose" : "bg-paper text-ink-soft"
              }`}
            >
              <Calendar className="h-3 w-3" />
              {formatDate(task.dueDate)}
              {overdue && " · overdue"}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="rounded p-1.5 text-ink-soft transition hover:bg-accent-soft hover:text-accent"
            aria-label="Edit task"
          >
            <Pencil className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete(task)}
            className="rounded p-1.5 text-ink-soft transition hover:bg-rose-soft hover:text-rose"
            aria-label="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
