export function BrandLogo({ className = '' }) {
  return (
    <svg
      className={`brand-logo ${className}`}
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        className="brand-logo__track"
        cx="20"
        cy="20"
        r="14.5"
        fill="none"
        strokeWidth="1.5"
      />
      <g className="brand-logo__orbit-outer">
        <path
          className="brand-logo__arc-primary"
          d="M20 5.5A14.5 14.5 0 0 1 34.5 20"
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          className="brand-logo__arc-primary"
          d="M20 34.5A14.5 14.5 0 0 1 5.5 20"
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </g>
      <g className="brand-logo__orbit-inner">
        <path
          className="brand-logo__arc-secondary"
          d="M11.5 15.2A9.5 9.5 0 0 1 24.8 11.5"
          fill="none"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          className="brand-logo__arc-secondary"
          d="M28.5 24.8A9.5 9.5 0 0 1 15.2 28.5"
          fill="none"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </g>
      <rect
        className="brand-logo__core"
        x="16.5"
        y="16.5"
        width="7"
        height="7"
        rx="2"
        transform="rotate(45 20 20)"
      />
    </svg>
  )
}
