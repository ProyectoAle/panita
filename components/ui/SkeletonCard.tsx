export function SkeletonCard() {
  return (
    <div className="card-surface rounded-2xl overflow-hidden flex flex-col h-full animate-[pulse_2s_ease-in-out_infinite]">
      <div className="aspect-[4/5] bg-white/5 w-full relative">
        {/* Placeholder image shimmer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
      </div>
      <div className="p-5 flex-1 flex flex-col space-y-3">
        <div className="h-4 bg-white/5 rounded-md w-1/3"></div>
        <div className="h-6 bg-white/10 rounded-md w-2/3"></div>
        <div className="h-4 bg-white/5 rounded-md w-1/2"></div>
        <div className="flex-1"></div>
        <div className="h-5 bg-white/10 rounded-md w-1/4 mt-4"></div>
      </div>
    </div>
  )
}
