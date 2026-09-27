import logoAsset from "@/assets/ads-logo.png.asset.json";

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
    <span className={`grid shrink-0 place-items-center rounded-full bg-wwd-card ${className}`}>
      <img src={logoAsset.url} alt="Alliance for Development Solutions" className="h-full w-full object-contain" width={500} height={500} />
    </span>
  );
}
