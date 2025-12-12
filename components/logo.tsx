export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="shield-shape" d="M 10 10 H 90 V 50 C 90 88 50 105 50 105 C 50 105 10 88 10 50 V 10 Z" />
        <clipPath id="shield-clip">
          <use href="#shield-shape" />
        </clipPath>
      </defs>

      <g clipPath="url(#shield-clip)">
        <rect x="0" y="0" width="100" height="120" fill="#0F3458" />
        <path d="M 33 34 H 110 V 130 H 33 Z" fill="#758CA6" stroke="white" strokeWidth="5" />
        <path
          d="M 35 62 H 65 C 65 75 50 92 50 92 C 50 92 35 75 35 62 Z"
          fill="#919191"
          stroke="white"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
