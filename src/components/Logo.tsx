export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 2L4 7v9c0 7.5 5.1 13.5 12 14 6.9-.5 12-6.5 12-14V7L16 2z"
          fill="var(--emerald-brand)"
        />
        <path
          d="M11 16l3.5 3.5L22 12"
          stroke="var(--bone)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      <span className="font-semibold tracking-tight text-[15px]">
        Aegis<span className="text-primary">.</span>Capital
      </span>
    </div>
  );
}
