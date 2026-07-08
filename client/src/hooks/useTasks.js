import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });

  const fetchTasks = useCallback(async (activeFilters) => {
    setLoading(true);
    setError("");
    try {
      const params = {};
      const f = activeFilters || filters;
      if (f.search) params.search = f.search;
      if (f.status) params.status = f.status;
      if (f.priority) params.priority = f.priority;

      const { data } = await api.get("/tasks", { params });
      setTasks(data.tasks);
      setStats(data.stats);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load tasks");
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  useEffect(() => {
    fetchTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const createTask = async (payload) => {
    const { data } = await api.post("/tasks", payload);
    toast.success("Task added");
    setTasks((prev) => [data, ...prev]);
    fetchTasks();
    return data;
  };

  const updateTask = async (id, payload) => {
    const { data } = await api.put(`/tasks/${id}`, payload);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    fetchTasks();
    return data;
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    toast.success("Task deleted");
    setTasks((prev) => prev.filter((t) => t._id !== id));
    fetchTasks();
  };

  const toggleStatus = async (task) => {
    const nextStatus = task.status === "Completed" ? "Pending" : "Completed";
    await updateTask(task._id, { status: nextStatus });
    toast.success(nextStatus === "Completed" ? "Marked complete" : "Marked pending");
  };

  return {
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
    refetch: fetchTasks,
  };
};
