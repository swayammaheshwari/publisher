const PATHS = {
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  check: 'M4 12l5 5L20 6',
  search: 'M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M20 20l-4-4',
  chevron: 'M9 6l6 6-6 6',
  play: 'M7 5l12 7-12 7z',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  book: 'M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM4 21V5',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  pen: 'M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3',
  spark: 'M12 3l2 6 6 3-6 2-2 7-2-7-6-2 6-3z',
  help: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 8v4M12 16h.01',
  question: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17h.01',
  folder: 'M3 6h6l2 2h10v11H3z',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  star: 'M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z',
  info: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 11v5M12 8h.01',
  history: 'M4 12a8 8 0 1 0 2.3-5.6L4 8.5M4 4v4.5h4.5M12 8v4l3 2',
  settings: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4',
  rocket: 'M5 15c-1 1-1.5 5-1.5 5s4-.5 5-1.5M9 15l-3-3c2-5 7-9 14-9 0 7-4 12-9 14zM15 9h.01',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  bag: 'M5 8h14l-1 12H6zM9 10V7a3 3 0 0 1 6 0v3',
  calendar: 'M5 5h14v15H5zM5 10h14M8 3v4M16 3v4',
  headset: 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H5a1 1 0 0 1-1-1zM20 14h-3v5h2a1 1 0 0 0 1-1zM17 19c0 1.5-2 2-4 2',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2',
  call: 'M5 5h3l2 4-2 2a10 10 0 0 0 5 5l2-2 4 2v3a1 1 0 0 1-1 1A14 14 0 0 1 4 6a1 1 0 0 1 1-1M14 4a6 6 0 0 1 6 6',
  chat: 'M4 20l1.5-4A8 8 0 1 1 9 19z',
  sun: 'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  moon: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5',
};

export default function Icon({ name, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name] ?? PATHS.folder} />
    </svg>
  );
}
