import axios from 'axios';

// Create Axios instance with base URL from environment variable
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Response interceptor: unwrap data, normalise errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.errors?.[0]?.message ||
      error.message ||
      'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

// ── Task API methods ──────────────────────────────────────────────────────────

/**
 * Fetch all tasks with optional query params:
 * { search, status, priority, sort, page, limit }
 */
export const fetchTasks = (params = {}) => api.get('/tasks', { params });

/** Fetch a single task by ID */
export const fetchTaskById = (id) => api.get(`/tasks/${id}`);

/** Create a new task */
export const createTask = (data) => api.post('/tasks', data);

/** Update an existing task by ID */
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);

/** Delete a task by ID */
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export default api;
