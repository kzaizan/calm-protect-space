import logoUrl from "@/assets/kz-mark.png";

export function Logo({
  className = "",
  showWordmark = true,
}: {
  className?: string;
  showWordmark?: boolean;
}) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={logoUrl}
        alt="Karim Zaizan Insurance Brokerage"
        className="h-10 w-auto object-contain"
        loading="eager"
        decoding="async"
      />
    </div>
  );
}
