export function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gray-200 rounded-lg" />
        <div className="h-5 bg-gray-200 rounded w-32" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3 bg-gray-100 rounded w-full" />
        <div className="h-3 bg-gray-100 rounded w-4/5" />
      </div>
      <div className="flex gap-1.5 mb-6">
        <div className="h-5 bg-gray-100 rounded w-14" />
        <div className="h-5 bg-gray-100 rounded w-16" />
      </div>
      <div className="h-4 bg-gray-200 rounded w-24" />
    </div>
  );
}

export function SkeletonCaseStudy() {
  return (
    <div className="bg-white rounded-xl border border-gray-100 overflow-hidden animate-pulse">
      <div className="aspect-[16/9] bg-gray-100" />
      <div className="p-6 space-y-3">
        <div className="h-3 bg-gray-200 rounded w-20" />
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="space-y-2">
          <div className="h-3 bg-gray-100 rounded w-full" />
          <div className="h-3 bg-gray-100 rounded w-4/5" />
        </div>
        <div className="flex gap-1.5 pt-2">
          <div className="h-5 bg-gray-100 rounded w-14" />
          <div className="h-5 bg-gray-100 rounded w-18" />
        </div>
      </div>
    </div>
  );
}
