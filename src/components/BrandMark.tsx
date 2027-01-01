type BrandMarkProps = {
  className?: string;
  size?: number;
};

export function BrandMark({ className, size = 32 }: BrandMarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" rx="14" fill="#0a0e12" />
      <g fill="#c8ff3d">
        <rect x="22" y="29.5" width="20" height="5" rx="1.5" />
        <rect x="8" y="27" width="6" height="10" rx="2" />
        <rect x="15" y="20" width="7" height="24" rx="2.5" />
        <rect x="42" y="20" width="7" height="24" rx="2.5" />
        <rect x="50" y="27" width="6" height="10" rx="2" />
      </g>
    </svg>
  );
}
