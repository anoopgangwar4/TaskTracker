import { useState, useEffect, useCallback } from 'react';
import { useTaskContext } from '../context/TaskContext';

/**
 * Manages filter/search/sort state and re-fetches tasks whenever
 * any of those parameters change.
 */
const useTasks = () => {
  const { tasks, statistics, pagination, loading, error, loadTasks, addTask, editTask, removeTask } = useTaskContext();

  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sort: 'newest',
    page: 1,
    limit: 9,
  });

  // Re-fetch whenever filters change
  useEffect(() => {
    loadTasks(filters);
  }, [filters, loadTasks]);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value, page: key === 'page' ? value : 1 }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ search: '', status: '', priority: '', sort: 'newest', page: 1, limit: 9 });
  }, []);

  return {
    tasks,
    statistics,
    pagination,
    loading,
    error,
    filters,
    updateFilter,
    resetFilters,
    loadTasks: () => loadTasks(filters),
    addTask,
    editTask,
    removeTask,
  };
};

export default useTasks;
