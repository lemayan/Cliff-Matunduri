export function MonogramMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <rect
        x="5"
        y="5"
        width="30"
        height="30"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="0.75"
      />
      <path
        d="M17.2 14.3C16.1 13.4 14.8 13 13.3 13C10.1 13 7.8 15.6 7.8 20C7.8 24.4 10.1 27 13.3 27C14.8 27 16.1 26.5 17.2 25.6"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="square"
      />
      <path
        d="M20.2 26.8V13.2L25.8 21.8L31.4 13.2V26.8"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
