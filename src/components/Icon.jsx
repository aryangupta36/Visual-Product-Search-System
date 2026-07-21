export default function Icon({ name, size = 16, className = "" }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "lens":
      return (
        <svg {...commonProps}>
          <circle cx="11" cy="11" r="5.5" />
          <path d="m15.5 15.5 4.5 4.5" />
        </svg>
      );
    case "discover":
      return (
        <svg {...commonProps}>
          <path d="M12 3 4 6l2 9 6 4 6-4 2-9-8-3Z" />
          <path d="m10 10 2 2 2-2" />
        </svg>
      );
    case "catalog":
      return (
        <svg {...commonProps}>
          <rect x="4" y="4" width="7" height="7" rx="1" />
          <rect x="13" y="4" width="7" height="7" rx="1" />
          <rect x="4" y="13" width="7" height="7" rx="1" />
          <rect x="13" y="13" width="7" height="7" rx="1" />
        </svg>
      );
    case "saved":
      return (
        <svg {...commonProps}>
          <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3-6 3V5a1 1 0 0 1 1-1Z" />
        </svg>
      );
    case "upload":
      return (
        <svg {...commonProps}>
          <path d="M12 16V5" />
          <path d="m8 9 4-4 4 4" />
          <path d="M5 15v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2" />
        </svg>
      );
    case "camera":
      return (
        <svg {...commonProps}>
          <path d="M5 8h2l1-2h8l1 2h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "search":
      return (
        <svg {...commonProps}>
          <circle cx="11" cy="11" r="5" />
          <path d="m15 15 4 4" />
        </svg>
      );
    case "filter":
      return (
        <svg {...commonProps}>
          <path d="M4 6h16" />
          <path d="M7 12h10" />
          <path d="M10 18h4" />
        </svg>
      );
    case "reset":
      return (
        <svg {...commonProps}>
          <path d="M21 12a9 9 0 1 1-2.64-6.36" />
          <path d="M21 3v6h-6" />
        </svg>
      );
    case "recent":
      return (
        <svg {...commonProps}>
          <path d="M12 6v6l4 2" />
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
    case "bookmark":
      return (
        <svg {...commonProps}>
          <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3-6 3V5a1 1 0 0 1 1-1Z" />
        </svg>
      );
    case "grid":
      return (
        <svg {...commonProps}>
          <rect x="4" y="4" width="6" height="6" rx="1" />
          <rect x="14" y="4" width="6" height="6" rx="1" />
          <rect x="4" y="14" width="6" height="6" rx="1" />
          <rect x="14" y="14" width="6" height="6" rx="1" />
        </svg>
      );
    case "list":
      return (
        <svg {...commonProps}>
          <path d="M8 6h12" />
          <path d="M8 12h12" />
          <path d="M8 18h12" />
          <circle cx="4" cy="6" r="1" />
          <circle cx="4" cy="12" r="1" />
          <circle cx="4" cy="18" r="1" />
        </svg>
      );
    case "sort":
      return (
        <svg {...commonProps}>
          <path d="m7 8 5-5 5 5" />
          <path d="m7 16 5 5 5-5" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...commonProps}>
          <path d="m12 3 1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3Z" />
          <path d="m19 14 0.7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14Z" />
        </svg>
      );
    case "heart":
      return (
        <svg {...commonProps}>
          <path d="M12 20s-6.5-4.35-8.2-8.12a4.9 4.9 0 0 1 8.2-5.38 4.9 4.9 0 0 1 8.2 5.38C18.5 15.65 12 20 12 20Z" />
        </svg>
      );
    case "star":
      return (
        <svg {...commonProps}>
          <path d="m12 3 2.5 5.5 5.8.8-4.4 4.1 1.1 5.6L12 16.4 6.9 19l1.1-5.6L3.7 9.3l5.8-.8L12 3Z" />
        </svg>
      );
    case "compare":
      return (
        <svg {...commonProps}>
          <path d="M8 4v16" />
          <path d="M4 8h4" />
          <path d="M16 4v16" />
          <path d="M12 8h4" />
        </svg>
      );
    case "preview":
      return (
        <svg {...commonProps}>
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <path d="M9 10h6" />
          <path d="M9 14h4" />
        </svg>
      );
    case "close":
      return (
        <svg {...commonProps}>
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        </svg>
      );
    case "save":
      return (
        <svg {...commonProps}>
          <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-3-6 3V5a1 1 0 0 1 1-1Z" />
        </svg>
      );
    case "cart":
      return (
        <svg {...commonProps}>
          <path d="M6 6h15l-2 9H8L6 6Z" />
          <path d="M10 17a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
          <path d="M17 17a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
          <path d="M11 9h5" />
          <path d="M13 7v4" />
        </svg>
      );
    case "check":
      return (
        <svg {...commonProps}>
          <path d="m5 12 4 4 10-10" />
        </svg>
      );
    case "tag":
      return (
        <svg {...commonProps}>
          <path d="M4 10V4h6l8 8-6 6-8-8Z" />
          <circle cx="8" cy="8" r="1" />
        </svg>
      );
    case "palette":
      return (
        <svg {...commonProps}>
          <path d="M12 3a9 9 0 0 0-9 9c0 2.8 1.4 5.3 3.5 6.9A1 1 0 0 0 7.5 18h.6a2 2 0 0 1 2 2v.5a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-.4a2 2 0 0 1 2-2h.6a1 1 0 0 0 .7-1.7A8.9 8.9 0 0 0 12 3Z" />
          <circle cx="9" cy="10" r="1" />
          <circle cx="12" cy="8" r="1" />
          <circle cx="15" cy="10" r="1" />
        </svg>
      );
    case "dollar":
      return (
        <svg {...commonProps}>
          <path d="M12 3v18" />
          <path d="M15 6a3 3 0 0 0-3-3H10a3 3 0 0 0 0 6h3a3 3 0 0 1 0 6H9a3 3 0 0 1-3-3" />
        </svg>
      );
    case "logout":
      return (
        <svg {...commonProps}>
          <path d="M10 17H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4" />
          <path d="m13 14 3-2-3-2" />
          <path d="M16 12H8" />
        </svg>
      );
    default:
      return null;
  }
}
