import logoUrl from "@/assets/kz-mark.png";

export function Logo({
  className = "",
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={logoUrl}
        alt="KZ Insurance Brokerage"
        width={36}
        height={36}
        className="h-9 w-9 object-contain"
        loading="eager"
        decoding="async"
      />
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="text-[13px] font-semibold tracking-[0.18em] uppercase">
            KZ Insurance
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Brokerage
          </span>
        </div>
      )}
    </div>
  );
}
