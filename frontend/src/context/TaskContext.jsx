import { createContext, useContext, useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import * as taskService from '../services/taskService';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [statistics, setStatistics] = useState({ total: 0, pending: 0, inProgress: 0, completed: 0 });
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load tasks with optional filters/search/sort/pagination
  const loadTasks = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const result = await taskService.fetchTasks(params);
      setTasks(result.data);
      setStatistics(result.statistics);
      setPagination(result.pagination);
    } catch (err) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTask = useCallback(async (data) => {
    const result = await taskService.createTask(data);
    toast.success('Task created successfully!');
    return result.data;
  }, []);

  const editTask = useCallback(async (id, data) => {
    const result = await taskService.updateTask(id, data);
    toast.success('Task updated successfully!');
    return result.data;
  }, []);

  const removeTask = useCallback(async (id) => {
    await taskService.deleteTask(id);
    toast.success('Task deleted successfully!');
  }, []);

  return (
    <TaskContext.Provider value={{ tasks, statistics, pagination, loading, error, loadTasks, addTask, editTask, removeTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within a TaskProvider');
  return ctx;
};
