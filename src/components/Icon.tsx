const paths = {
  menu: <path d="M3 5h18M3 12h18M3 19h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  award: <><circle cx="12" cy="8" r="6" /><path d="m8 13-1 10 5-3 5 3-1-10" /></>,
  chart: <><path d="M4 4v16h16M8 15l4-4 3 2 5-6" /><path d="M16 7h4v4" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>,
  check: <path d="m4 12 5 5L20 6" />,
  star: <path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.4 6.6h.01" /></>,
  facebook: <path d="M15 21v-8h3l.5-4H15V7c0-1 .4-2 2-2h2V2h-3c-3 0-5 2-5 5v2H8v4h3v8z" />,
  youtube: <><rect x="2.5" y="5.5" width="19" height="13" rx="3" /><path d="m10 9 5 3-5 3z" /></>,
}

export type IconName = keyof typeof paths

export function Icon({ name, size = 24, filled = false }: {
  name: IconName
  size?: number
  filled?: boolean
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}
