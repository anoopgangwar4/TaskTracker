const Pagination = ({ pagination, onPageChange }) => {
  const { page, totalPages, total, limit } = pagination;
  if (totalPages <= 1) return null;

  const from = (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);

  return (
    <div className="flex items-center justify-between py-4">
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Showing <span className="font-medium text-slate-700 dark:text-slate-300">{from}–{to}</span> of <span className="font-medium text-slate-700 dark:text-slate-300">{total}</span> tasks
      </p>
      <div className="flex items-center gap-1">
        <PageBtn onClick={() => onPageChange(page - 1)} disabled={page === 1} aria-label="Previous page">
          ‹
        </PageBtn>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <PageBtn key={p} onClick={() => onPageChange(p)} active={p === page}>
            {p}
          </PageBtn>
        ))}
        <PageBtn onClick={() => onPageChange(page + 1)} disabled={page === totalPages} aria-label="Next page">
          ›
        </PageBtn>
      </div>
    </div>
  );
};

const PageBtn = ({ children, onClick, disabled, active, ...props }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    {...props}
    className={`min-w-[32px] h-8 px-2 text-sm rounded-lg font-medium transition-colors ${
      active
        ? 'bg-indigo-600 text-white'
        : disabled
        ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed'
        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
    }`}
  >
    {children}
  </button>
);

export default Pagination;
