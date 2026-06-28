import { useState } from 'react';
import useTasks from '../hooks/useTasks';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import FilterBar from '../components/FilterBar';
import StatsCards from '../components/StatsCards';
import Pagination from '../components/Pagination';
import Modal from '../components/Modal';
import { toast } from 'react-toastify';

const Home = () => {
  const { tasks, statistics, pagination, loading, filters, updateFilter, resetFilters, loadTasks, addTask, editTask, removeTask } = useTasks();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openCreate = () => { setEditingTask(null); setModalOpen(true); };
  const openEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingTask(null); };

  const handleSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      if (editingTask) {
        await editTask(editingTask._id, data);
      } else {
        await addTask(data);
      }
      closeModal();
      loadTasks();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await removeTask(id);
      loadTasks();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Track and manage your tasks</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        >
          <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Task
        </button>
      </div>

      {/* Stats */}
      <StatsCards statistics={statistics} />

      {/* Filters */}
      <FilterBar filters={filters} onFilterChange={updateFilter} onReset={resetFilters} />

      {/* Task Grid */}
      <TaskList tasks={tasks} loading={loading} onEdit={openEdit} onDelete={handleDelete} />

      {/* Pagination */}
      <Pagination pagination={pagination} onPageChange={(p) => updateFilter('page', p)} />

      {/* Create / Edit Modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editingTask ? 'Edit Task' : 'Create New Task'}>
        <TaskForm task={editingTask} onSubmit={handleSubmit} onCancel={closeModal} isSubmitting={isSubmitting} />
      </Modal>
    </main>
  );
};

export default Home;
