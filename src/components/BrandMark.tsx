interface BrandMarkProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function BrandMark({ variant = "light", size = "md" }: BrandMarkProps) {
  const isLightOnDark = variant === "light";
  const primaryFill = isLightOnDark ? "#FFFFFF" : "#081B2C";
  const textColor = isLightOnDark ? "text-white" : "text-[#081B2C]";
  const subColor = isLightOnDark ? "text-slate-300" : "text-slate-600";

  const iconSize = size === "sm" ? 32 : size === "lg" ? 44 : 38;

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top angled arm of geometric E */}
        <path
          d="M10 35V22.5C10 20.6 10.8 18.8 12.2 17.5L23.4 7.4C24.6 6.3 26.2 5.7 27.9 5.7H56L48.6 14.5H27.2L10 35Z"
          fill={primaryFill}
        />
        {/* Middle teal parallelogram bar */}
        <path
          d="M20.5 36.2L28.2 27.2H52.5L45.1 36.2H20.5Z"
          fill="#00B5AD"
        />
        {/* Bottom angled arm of geometric E */}
        <path
          d="M10 51.8C10 54.4 12.1 56.5 14.7 56.5H44.5L54.2 46.8H21.2L21.2 38.2L10 49.4V51.8Z"
          fill={primaryFill}
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${textColor}`}
        >
          Edyll
        </span>
        <span
          className={`font-sans text-[10px] font-semibold tracking-[0.34em] uppercase mt-0.5 ${subColor}`}
        >
          SERVICES
        </span>
      </span>
    </span>
  );
}
