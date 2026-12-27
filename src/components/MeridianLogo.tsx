export function MeridianLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <clipPath id="meridian-logo-clip">
            <circle cx="14" cy="14" r="12.5" />
          </clipPath>
        </defs>
        <g clipPath="url(#meridian-logo-clip)" strokeWidth="2.5" strokeLinecap="round">
          <line x1="-2" y1="10" x2="10" y2="-2" stroke="#0B162C" />
          <line x1="-2" y1="17" x2="17" y2="-2" stroke="#0B162C" />
          <line x1="-1" y1="23" x2="23" y2="-1" stroke="#C4A265" />
          <line x1="4" y1="27" x2="27" y2="4" stroke="#0B162C" />
          <line x1="11" y1="28" x2="28" y2="11" stroke="#0B162C" />
          <line x1="18" y1="29" x2="29" y2="18" stroke="#0B162C" />
        </g>
        <circle cx="14" cy="14" r="12.5" stroke="#0B162C" strokeWidth="1.2" strokeOpacity="0.18" />
      </svg>
      <span className="font-display text-[22px] font-extrabold tracking-[-0.035em] text-[#0B162C] leading-none">
        meridian<span className="text-[#C4A265]">.</span>
      </span>
    </span>
  );
}
