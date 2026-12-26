const PATHS = {
  volume: 'M3 9v6h4l5 4V5L7 9H3zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12',
  mute: 'M3 9v6h4l5 4V5L7 9H3zM16 9l5 6M21 9l-5 6',
  lock: 'M5 11h14v9H5zM8 11V7a4 4 0 0 1 8 0v4',
  check: 'M4 12l5 5L20 6',
  play: 'M7 4l13 8-13 8z',
  trophy: 'M7 4h10v6a5 5 0 0 1-10 0zM7 6H3v2a3 3 0 0 0 4 3M17 6h4v2a3 3 0 0 1-4 3M12 15v4M8 20h8',
  file: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  back: 'M20 12H5M11 5l-7 7 7 7',
  forward: 'M4 12h15M13 5l7 7-7 7',
  mic: 'M9 4h6v9H9zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8',
  stop: 'M6 6h12v12H6z',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3.5 3.5 3.5 14.5 0 18M12 3c-3.5 3.5-3.5 14.5 0 18',
  terminal: 'M3 4h18v16H3zM7 9l3 3-3 3M12 15h5',
  bolt: 'M13 3L5 14h6l-1 7 8-11h-6z',
  upload: 'M12 16V4M7 9l5-5 5 5M4 20h16',
  route: 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 17h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6',
  refresh: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5',
  chat: 'M4 5h16v11H9l-5 4z',
  loop: 'M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1',
  flow: 'M9 3h6v5H9zM12 8v4M5 12h14M5 12v3M19 12v3M2 15h6v5H2zM16 15h6v5h-6z',
  window: 'M3 5h18v14H3zM3 9h18M6.5 7h.01M9.5 7h.01',
  flag: 'M5 21V4M5 4h13l-3 4 3 4H5',
  spark: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',
  chevron: 'M6 9l6 6 6-6',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M17 4.5a3.5 3.5 0 0 1 0 6.5M19 14a5 5 0 0 1 3 5v1',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
}

/** Line icon: 1.75px stroke, square joins. Decorative; the text next to it says what it means. */
function Icon({ name, size = 20 }) {
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  )
}

export default Icon
