/** Overhead drawing of a pool: lane ropes, ripples, and one beginner with a float. */
export function PoolArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 360"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Drawing of a swimmer holding a float in a pool lane"
      className={className}
    >
      <rect width="480" height="360" fill="#5DB4DE" />
      <g fill="none" stroke="#8FD0EC" strokeWidth="7" strokeLinecap="round">
        <path d="M24 46q22-16 44 0t44 0M178 28q18-13 36 0t36 0M338 52q22-16 44 0t44 0" />
        <path d="M52 166q18-13 36 0t36 0M356 158q20-14 40 0t40 0M196 214q16-12 32 0" />
        <path d="M30 312q22-16 44 0t44 0M206 330q18-13 36 0t36 0M372 306q20-14 40 0t40 0" />
      </g>
      <g strokeWidth="11" strokeLinecap="round" fill="none">
        <path d="M-10 104H490M-10 256H490" stroke="#fff" />
        <path
          d="M-10 104H490M-10 256H490"
          stroke="#1C66A8"
          strokeDasharray="22 44"
        />
      </g>
      <g>
        <path
          d="M132 170c-22-6-38-4-54 4M132 192c-22 6-38 4-54-4"
          stroke="#C98B63"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <rect x="124" y="156" width="96" height="50" rx="24" fill="#1C4F87" />
        <path
          d="M204 162c26-14 46-14 74-8M204 200c26 14 46 14 74 8"
          stroke="#C98B63"
          strokeWidth="13"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="238" cy="181" r="22" fill="#F5CF66" />
        <path d="M226 163a22 22 0 0 0 0 36" stroke="#DDAE36" strokeWidth="5" fill="none" />
        <rect x="272" y="140" width="50" height="82" rx="20" fill="#fff" />
        <path d="M288 156v50" stroke="#1C66A8" strokeWidth="8" strokeLinecap="round" />
      </g>
    </svg>
  );
}
