export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8 lg:p-12 animate-pulse space-y-8">
      {/* Controls skeleton */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <div className="h-10 w-32 bg-slate-200 rounded-lg"></div>
          <div className="h-10 w-32 bg-slate-200 rounded-lg"></div>
        </div>
        <div className="h-10 w-32 bg-slate-200 rounded-lg"></div>
      </div>

      {/* Title skeleton */}
      <div className="space-y-3">
        <div className="h-4 bg-slate-200 rounded w-24"></div>
        <div className="h-8 bg-slate-200 rounded w-3/4"></div>
      </div>

      {/* Content block */}
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="h-32 bg-slate-100 rounded-xl border border-slate-200"></div>
        
        {/* Diagram skeleton */}
        <div className="h-80 bg-slate-100 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center space-y-4">
           <div className="w-16 h-16 bg-slate-200 rounded-full"></div>
           <div className="w-32 h-4 bg-slate-200 rounded"></div>
        </div>
        
        <div className="h-24 bg-slate-100 rounded-xl border border-slate-200"></div>
      </div>
    </div>
  );
}
