/**
 * Page loading skeleton
 */
export function PageLoader() {
  return (
    <div className="animate-pulse">
      <div className="h-48 bg-slate-200 dark:bg-slate-700" />
      <div className="container-app py-8">
        <div className="mb-6 h-8 w-48 rounded bg-slate-200 dark:bg-slate-700" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="rounded-lg bg-white p-4 dark:bg-slate-800">
              <div className="aspect-square rounded bg-slate-200 dark:bg-slate-700" />
              <div className="mt-4 h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-700" />
              <div className="mt-2 h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

