export default function TechnologyIcon({
  symbol,
  logo = '',
  name = '',
}: {
  symbol: string;
  logo?: string;
  name?: string;
}) {
  if (logo)
    return (
      <img
        className="technology-icon"
        src={logo}
        alt={`Logo ${name}`}
        width="40"
        height="40"
        loading="lazy"
      />
    );
  if (symbol === 'react')
    return (
      <svg
        className="technology-icon react-icon"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.7">
          <ellipse cx="24" cy="24" rx="21" ry="8" />
          <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(120 24 24)" />
        </g>
        <circle cx="24" cy="24" r="3.4" fill="currentColor" />
      </svg>
    );
  if (symbol === 'nextjs')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.5" />
        <path d="M15 32V16L34 39M31 16V29" stroke="currentColor" strokeWidth="2.4" />
      </svg>
    );
  if (symbol === 'typescript')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="42"
          height="42"
          rx="7"
          fill="currentColor"
          fillOpacity=".12"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M11 20H27M19 20V36M39 23C34 17 27 23 31 27L36 29C42 32 37 39 30 34"
          stroke="currentColor"
          strokeWidth="2.8"
          fill="none"
        />
      </svg>
    );
  if (symbol === 'tailwind')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
        <path d="M24 10C18 10 14 13 12 19C15 15 19 15 23 18C25 20 28 23 33 23C39 23 43 20 45 14C42 18 38 18 34 15C32 13 29 10 24 10ZM12 25C6 25 2 28 0 34C3 30 7 30 11 33C13 35 16 38 21 38C27 38 31 35 33 29C30 33 26 33 22 30C20 28 17 25 12 25Z" />
      </svg>
    );
  if (symbol === 'nodejs')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 2L43 13V35L24 46L5 35V13Z" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M16 18V32C16 36 11 35 11 32M35 20C31 15 24 18 27 23L32 25C38 28 33 35 26 30"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  if (symbol === 'yolo')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M8 16V10C8 8.9 8.9 8 10 8H16M32 8H38C39.1 8 40 8.9 40 10V16M40 32V38C40 39.1 39.1 40 38 40H32M16 40H10C8.9 40 8 39.1 8 38V32"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="7" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="24" cy="24" r="2.2" fill="currentColor" />
      </svg>
    );
  if (symbol === 'php')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <ellipse cx="24" cy="24" rx="21" ry="12" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M11 29V19H15C17 19 18 20 18 22C18 24 17 25 15 25H11M21 29V17M21 22H24.5C26 22 27 23 27 24.5V29M30 29V19H34C36 19 37 20 37 22C37 24 36 25 34 25H30"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (symbol === 'python')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M24 10C16 10 10 16 10 24C10 32 16 38 24 38C32 38 38 32 38 24C38 16 32 10 24 10ZM14 24C14 18 18 14 24 14C30 14 34 18 34 24C34 30 30 34 24 34C18 34 14 30 14 24Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="2" fill="currentColor" />
      </svg>
    );
  if (symbol === 'mysql')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M14 10H34C37.3 10 40 12.7 40 16V32C40 35.3 37.3 38 34 38H14C10.7 38 8 35.3 8 32V16C8 12.7 10.7 10 14 10Z"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path
          d="M14 20H34M24 10V38"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  if (symbol === 'supabase')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M12 12L24 36L36 12"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M24 36V12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  if (symbol === 'docker')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M14 10H34C37.3 10 40 12.7 40 16V32C40 35.3 37.3 38 34 38H14C10.7 38 8 35.3 8 32V16C8 12.7 10.7 10 14 10Z"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <path d="M24 10V38M14 20H34" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  if (symbol === 'git')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="24" cy="24" r="3" fill="currentColor" />
        <path
          d="M24 10V14M24 34V30M14 24H10M34 24H38"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  if (symbol === 'vscode')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M10 10L24 6L38 10L24 14ZM10 38L24 42L38 38L24 34ZM10 10L10 38M38 10L38 38M10 10L24 24L10 38M38 10L24 24L38 38"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (symbol === 'postman')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M12 12H36V36H12Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M12 12L36 36" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="24" cy="24" r="3" fill="currentColor" />
      </svg>
    );
  if (symbol === 'figma')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M14 14H24V24H14ZM24 24H34V34H24Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  if (symbol === 'cisco')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M12 36Q24 12 36 36"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 36L36 36M24 12L24 36"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    );
  if (symbol === 'canva')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M12 24C12 16 18 10 26 10C34 10 40 16 40 24C40 32 34 38 26 38C18 38 12 32 12 24Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M26 10V38" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  if (symbol === 'office')
    return (
      <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M12 12H36V36H12Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M12 24H36M24 12V36" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="14" y="14" width="8" height="8" stroke="currentColor" strokeWidth="1.2" />
        <rect x="26" y="14" width="8" height="8" stroke="currentColor" strokeWidth="1.2" />
        <rect x="14" y="26" width="8" height="8" stroke="currentColor" strokeWidth="1.2" />
        <rect x="26" y="26" width="8" height="8" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    );
  return (
    <svg className="technology-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M7 32L17 12L14 26H25L20 38L40 15"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
