import { useEffect, useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

const emptyForm = { title: "", description: "", priority: "Medium", dueDate: "", status: "Pending" };

const TaskModal = ({ open, onClose, onSubmit, initialTask }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title,
        description: initialTask.description || "",
        priority: initialTask.priority,
        dueDate: initialTask.dueDate ? initialTask.dueDate.slice(0, 10) : "",
        status: initialTask.status,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [initialTask, open]);

  if (!open) return null;

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = "Title is required";
    if (form.title.length > 120) next.title = "Keep the title under 120 characters";
    if (!form.dueDate) next.dueDate = "Due date is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({ ...form, title: form.title.trim() });
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4">
      <div className="w-full max-w-md rounded-card border border-line bg-surface p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-ink">
            {initialTask ? "Edit task" : "New task"}
          </h2>
          <button onClick={onClose} className="rounded p-1 text-ink-soft hover:bg-paper" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-card border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent"
              placeholder="e.g. Finish calculus problem set"
            />
            {errors.title && <p className="mt-1 text-xs text-rose">{errors.title}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-ink">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full resize-none rounded-card border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent"
              placeholder="Optional details"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Priority</label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="w-full rounded-card border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Due date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="w-full rounded-card border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent"
              />
              {errors.dueDate && <p className="mt-1 text-xs text-rose">{errors.dueDate}</p>}
            </div>
          </div>

          {initialTask && (
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-card border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-accent"
              >
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-card bg-accent py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? "Saving…" : initialTask ? "Save changes" : "Add task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
