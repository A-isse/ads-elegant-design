export function LeafMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M3 29C3 15 11 5 27 3c0 14-8 23-20 24l-4 2Zm4-4c5-6 9-11 15-17-7 4-11 9-15 17Z" />
      <path d="M13 29c0-8 6-14 16-16-1 9-7 15-16 16Z" opacity=".75" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-1.5 ${className}`}>
      <LeafMark className="size-[1.05em]" />
      <span className="font-extrabold leading-none tracking-[-0.05em]">ADS</span>
    </span>
  );
}
