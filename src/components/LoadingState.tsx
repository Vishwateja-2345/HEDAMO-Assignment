export function LoadingState() {
  return (
    <div className="space-y-4 transition-opacity duration-200 ease-in-out">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="bg-white border border-slate-100 rounded-lg p-6"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0 pr-4">
              <div className="space-y-3">
                <div className="h-5 bg-slate-200 rounded w-2/3 animate-pulse"></div>
                <div className="h-4 bg-slate-100 rounded w-1/3 animate-pulse"></div>
                <div className="h-4 bg-slate-100 rounded w-1/2 animate-pulse"></div>
              </div>
            </div>
            <div className="flex-shrink-0">
              <div className="h-6 bg-slate-100 rounded w-16 animate-pulse"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
