import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center py-32 text-center">
    <p className="text-8xl font-bold text-indigo-100 dark:text-indigo-900 select-none">404</p>
    <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-4 mb-2">Page not found</h1>
    <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <Link
      to="/"
      className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-colors"
    >
      ← Back to Dashboard
    </Link>
  </main>
);

export default NotFound;
