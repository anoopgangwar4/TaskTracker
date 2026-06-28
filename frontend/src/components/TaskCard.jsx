import { useState } from 'react';
import { STATUS_STYLES, PRIORITY_STYLES, PRIORITY_DOT } from '../utils/constants';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const [confirming, setConfirming] = useState(false);

  const formatDate = (date) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Completed';

  return (
    <div className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 flex flex-col gap-3 hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-700 transition-all duration-200 animate-fade-in">
      {/* Status + Priority badges */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[task.status]}`}>
          {task.status}
        </span>
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${PRIORITY_DOT[task.priority]}`} />
          {task.priority}
        </span>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-slate-900 dark:text-white text-base leading-snug line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* Footer: date + actions */}
      <div className="flex items-center justify-between pt-1 mt-auto">
        <div className="text-xs text-slate-400 dark:text-slate-500">
          {task.dueDate ? (
            <span className={isOverdue ? 'text-red-500 font-medium' : ''}>
              {isOverdue ? '⚠ ' : ''}Due {formatDate(task.dueDate)}
            </span>
          ) : (
            <span>Created {formatDate(task.createdAt)}</span>
          )}
        </div>

        {/* Action buttons */}
        {confirming ? (
          <div className="flex items-center gap-2 animate-fade-in">
            <span className="text-xs text-slate-500 dark:text-slate-400">Delete?</span>
            <button
              onClick={() => { onDelete(task._id); setConfirming(false); }}
              className="px-2.5 py-1 text-xs font-medium bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors"
            >
              Yes
            </button>
            <button
              onClick={() => setConfirming(false)}
              className="px-2.5 py-1 text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              No
            </button>
          </div>
        ) : (
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
            <button
              onClick={() => onEdit(task)}
              className="px-3 py-1.5 text-xs font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => setConfirming(true)}
              className="px-3 py-1.5 text-xs font-medium bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
