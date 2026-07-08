import { useState } from "react";
import { Plus, Search } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import Spinner from "../components/Spinner";
import EmptyState from "../components/EmptyState";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../hooks/useTasks";

const Dashboard = () => {
  const { user } = useAuth();
  const {
    tasks,
    stats,
    loading,
    error,
    filters,
    setFilters,
    createTask,
    updateTask,
    deleteTask,
    toggleStatus,
  } = useTasks();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchInput, setSearchInput] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters({ ...filters, search: searchInput.trim() });
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleSubmit = async (payload) => {
    if (editingTask) {
      await updateTask(editingTask._id, payload);
      toast.success("Task updated");
    } else {
      await createTask(payload);
    }
  };

  const handleDelete = async (task) => {
    if (window.confirm(`Delete "${task.title}"? This can't be undone.`)) {
      try {
        await deleteTask(task._id);
      } catch (err) {
        toast.error(err.response?.data?.message || "Could not delete task");
      }
    }
  };

  const filterButton = (key, value, label) => {
    const active = filters[key] === value;
    return (
      <button
        onClick={() => setFilters({ ...filters, [key]: active ? "" : value })}
        className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
          active
            ? "border-accent bg-accent-soft text-accent"
            : "border-line bg-surface text-ink-soft hover:border-accent"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <h1 className="font-display text-2xl font-semibold text-ink">
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="mt-1 text-sm text-ink-soft">Here's where your study tasks stand today.</p>

        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          <StatCard label="Total tasks" value={stats.total} tone="accent" />
          <StatCard label="Completed" value={stats.completed} tone="sage" />
          <StatCard label="Pending" value={stats.pending} tone="amber" />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <form onSubmit={handleSearchSubmit} className="flex w-full max-w-sm items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
              <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search tasks by title"
                className="w-full rounded-card border border-line bg-surface py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-accent"
              />
            </div>
          </form>

          <button
            onClick={openCreateModal}
            className="flex items-center justify-center gap-1.5 rounded-card bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Add task
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {filterButton("status", "Pending", "Pending")}
          {filterButton("status", "Completed", "Completed")}
          {filterButton("priority", "High", "High priority")}
        </div>

        <div className="mt-6 space-y-3">
          {loading && <Spinner label="Loading your tasks" />}

          {!loading && error && (
            <p className="rounded-card border border-line bg-rose-soft px-4 py-3 text-sm text-rose">{error}</p>
          )}

          {!loading && !error && tasks.length === 0 && (
            <EmptyState
              title="No tasks here yet"
              hint="Add your first study task to start tracking what's due and what's done."
            />
          )}

          {!loading &&
            !error &&
            tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={toggleStatus}
                onEdit={openEditModal}
                onDelete={handleDelete}
              />
            ))}
        </div>
      </main>

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        initialTask={editingTask}
      />
    </div>
  );
};

export default Dashboard;
