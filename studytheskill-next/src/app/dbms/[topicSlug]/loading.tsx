export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 lg:p-12 animate-pulse space-y-8">
      {/* Title skeleton */}
      <div className="space-y-3">
        <div className="h-4 bg-slate-200 rounded w-24"></div>
        <div className="h-8 bg-slate-200 rounded w-3/4"></div>
      </div>

      {/* Content block 1 */}
      <div className="space-y-4 rounded-xl border border-slate-100 p-6">
        <div className="h-4 bg-slate-200 rounded w-full"></div>
        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
        <div className="h-4 bg-slate-200 rounded w-4/6"></div>
      </div>

      {/* Diagram/Visual skeleton */}
      <div className="h-64 bg-slate-100 rounded-xl border-2 border-dashed border-slate-200"></div>

      {/* Content block 2 */}
      <div className="space-y-4">
        <div className="h-4 bg-slate-200 rounded w-full"></div>
        <div className="h-4 bg-slate-200 rounded w-11/12"></div>
      </div>
    </div>
  );
}
