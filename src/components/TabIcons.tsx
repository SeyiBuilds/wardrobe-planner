// Line icons for the tabs, drawn here rather than loaded from an icon service.
// They sit next to a written label, so they're hidden from screen readers.

type IconProps = { className?: string };

function Icon({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export function WeekIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="1" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </Icon>
  );
}

export function HangerIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M12 11V9.5a2 2 0 1 0-2-2" />
      <path d="M12 11 3.6 17.2c-.6.4-.3 1.3.4 1.3h16c.7 0 1-.9.4-1.3Z" />
    </Icon>
  );
}

export function SparkleIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <path d="M11 3.5c.8 4.2 2.8 6.2 7 7-4.2.8-6.2 2.8-7 7-.8-4.2-2.8-6.2-7-7 4.2-.8 6.2-2.8 7-7Z" />
      <path d="M18.5 15.5c.3 1.3.9 1.9 2.2 2.2-1.3.3-1.9.9-2.2 2.2-.3-1.3-.9-1.9-2.2-2.2 1.3-.3 1.9-.9 2.2-2.2Z" />
    </Icon>
  );
}

export function WasherIcon({ className }: IconProps) {
  return (
    <Icon className={className}>
      <rect x="4" y="3" width="16" height="18" rx="1.5" />
      <path d="M4 7.5h16" />
      <circle cx="12" cy="14.2" r="4.2" />
      <path d="M7 5.25h.01M9.5 5.25h.01" />
    </Icon>
  );
}
