/** Full-page centered spinner */
export const Loader = () => (
  <div className="flex items-center justify-center py-20" role="status" aria-label="Loading">
    <div className="w-10 h-10 border-4 border-indigo-200 dark:border-indigo-900 border-t-indigo-600 rounded-full animate-spin" />
  </div>
);

/** Skeleton card placeholder */
export const SkeletonCard = () => (
  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5 animate-pulse">
    <div className="flex gap-2 mb-3">
      <div className="h-5 w-20 bg-slate-200 dark:bg-slate-700 rounded-full" />
      <div className="h-5 w-16 bg-slate-200 dark:bg-slate-700 rounded-full" />
    </div>
    <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2" />
    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full mb-1" />
    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3 mb-4" />
    <div className="flex justify-between mt-4">
      <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
      <div className="flex gap-2">
        <div className="h-8 w-16 bg-slate-200 dark:bg-slate-700 rounded-lg" />
        <div className="h-8 w-16 bg-slate-200 dark:bg-slate-700 rounded-lg" />
      </div>
    </div>
  </div>
);

export default Loader;
