import {
  ArrowRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  X,
  Check,
  Star,
  Quote,
  Phone,
  Mail,
  MapPin,
  Clock,
  Home,
  Building2,
  BedDouble,
  Bath,
  Maximize2,
  ShieldCheck,
  FileText,
  Handshake,
  Wrench,
  KeyRound,
  TrendingUp,
  Compass,
  Loader2,
  MoveHorizontal,
} from 'lucide-react';

const LUCIDE_MAP = {
  arrowRight: ArrowRight,
  arrowUp: ArrowUp,
  arrowDown: ArrowDown,
  arrowLeft: ArrowLeft,
  chevronRight: ChevronRight,
  chevronLeft: ChevronLeft,
  plus: Plus,
  minus: Minus,
  close: X,
  x: X,
  check: Check,
  star: Star,
  quote: Quote,
  phone: Phone,
  mail: Mail,
  pin: MapPin,
  clock: Clock,
  roof: Home,
  home: Home,
  towers: Building2,
  building: Building2,
  bed: BedDouble,
  bath: Bath,
  area: Maximize2,
  shield: ShieldCheck,
  document: FileText,
  handshake: Handshake,
  tools: Wrench,
  key: KeyRound,
  chart: TrendingUp,
  compass: Compass,
  loader: Loader2,
  drag: MoveHorizontal,
};

const BRAND_PATHS = {
  facebook: <path d="M14.5 3.5h-2a3.5 3.5 0 0 0-3.5 3.5v3H6.5v3.5H9v7h3.5v-7H15l.5-3.5h-3V7.5a1 1 0 0 1 1-1h2v-3Z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.2 6.8h.01" strokeWidth="2" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
      <path d="M8 10.5v6M8 7.5v.01M11.5 16.5v-6M11.5 13a2.5 2.5 0 0 1 5 0v3.5" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
      <path d="m10 9 5 3-5 3V9Z" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20l1.2-4.1A8.5 8.5 0 1 1 8.4 19L4 20Z" />
      <path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.6-2-1-1 .9a4.5 4.5 0 0 1-2.8-2.8l.9-1-1-2L9 8.5Z" />
    </>
  ),
};

/**
 * Thin-stroke Lucide icon wrapper matching our architectural gold line language.
 * Default strokeWidth is 1.25 per design spec.
 */
export default function Icon({ name, size = 20, strokeWidth = 1.25, title, className = '' }) {
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true, focusable: 'false' };

  if (BRAND_PATHS[name]) {
    return (
      <svg
        className={`icon icon--${name} ${className}`}
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        {...a11y}
      >
        {BRAND_PATHS[name]}
      </svg>
    );
  }

  const LucideIcon = LUCIDE_MAP[name] || Star;
  return <LucideIcon size={size} strokeWidth={strokeWidth} className={`icon ${className}`} {...a11y} />;
}
