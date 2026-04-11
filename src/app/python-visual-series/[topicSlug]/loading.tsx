export default function Loading() {
  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8 lg:p-10 animate-pulse space-y-6">
      {/* Controls skeleton */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <div className="h-10 w-32 bg-slate-200 rounded-lg"></div>
          <div className="h-10 w-32 bg-slate-200 rounded-lg"></div>
        </div>
        <div className="h-10 w-32 bg-slate-200 rounded-lg"></div>
      </div>

      {/* Title skeleton */}
      <div className="h-24 bg-slate-100 rounded-xl border border-slate-200"></div>

      {/* Editor/Content skeleton */}
      <div className="space-y-4">
        <div className="h-24 bg-slate-100 rounded-xl border border-slate-200"></div>
        <div className="h-64 bg-slate-100 rounded-xl border border-slate-200 flex flex-col items-center justify-center space-y-4">
             <div className="h-8 w-48 bg-slate-200 rounded"></div>
             <div className="h-4 w-32 bg-slate-200 rounded"></div>
        </div>
      </div>
    </div>
  );
}
