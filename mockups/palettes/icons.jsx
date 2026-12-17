const paths = {
  list: "M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5",
  undo: "M9 5 3 11l6 6 M3 11h11a6 6 0 0 1 6 6v2",
  redo: "m15 5 6 6-6 6 M21 11H10a6 6 0 0 0-6 6v2",
  saved: "M6 3h12v18l-6-4-6 4z",
  lock: "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 15v2",
  open: "M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0 M12 15v2",
  shuffle: "M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3m4-6c2-2 3-3 5-3h2m-3-3 3 3-3 3",
  rotate: "M3 8h17l-4-4 M21 16H4l4 4",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  close: "M6 6l12 12M18 6 6 18",
  check: "m4 12 5 5 11-11",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6m0-10v.3",
  desktop: "M3 4h18v13H3z M12 17v4m-5 0h10",
  phone: "M7 2h10q1 0 1 1v18q0 1-1 1H7q-1 0-1-1V3q0-1 1-1Z M11 19h2",
  expand: "M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5",
  shrink: "M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5",
  compare: "M12 2v20M9 5H4v14h5m6 0h5V5h-5",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  copy: "M9 9h12v12H9z M15 6V3H3v12h3",
  down: "m6 9 6 6 6-6",
}
export function Icon({ name, size = 17, filled = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
export function Action({ name, label, filled, ...props }) {
  return (
    <button class="action" title={label} aria-label={label} {...props}>
      <Icon name={name} filled={filled} />
    </button>
  )
}
