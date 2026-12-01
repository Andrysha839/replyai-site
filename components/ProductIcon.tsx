// Оригінальні знаки продуктів KADEX: єдиний стиль (тонка золота лінія, квадратна рамка як у знака K).
const G = "#d7c6a5";

const marks: Record<string, React.ReactNode> = {
  // телефон з меню та кутами QR-коду
  menu: (
    <>
      <rect x="15" y="8" width="18" height="32" rx="3" />
      <path d="M19 15h10M19 20h10M19 25h6" />
      <path d="M19 32h3v3h-3zM26 32h3v3h-3z" />
    </>
  ),
  // бульбашка відповіді з іскрою
  reply: (
    <>
      <path d="M11 13a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H21l-7 6v-6a3 3 0 0 1-3-3z" />
      <path d="M24 15v10M19 20h10" />
    </>
  ),
  // мітка на мапі
  maps: (
    <>
      <path d="M24 40s-11-9.5-11-18a11 11 0 0 1 22 0c0 8.500-11 18-11 18z" />
      <circle cx="24" cy="22" r="4" />
    </>
  ),
  // сітка публікацій, одна виділена
  social: (
    <>
      <rect x="10" y="10" width="12" height="12" />
      <rect x="26" y="10" width="12" height="12" fill={G} fillOpacity="0.9" />
      <rect x="10" y="26" width="12" height="12" />
      <rect x="26" y="26" width="12" height="12" />
    </>
  ),
  // вікно браузера
  site: (
    <>
      <rect x="9" y="11" width="30" height="26" rx="2" />
      <path d="M9 19h30" />
      <path d="M14 15h.01M18 15h.01" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M14 24h10v8H14zM28 24h7M28 28h7M28 32h4" />
    </>
  ),
  // календар зі стрілками обміну
  shifts: (
    <>
      <rect x="9" y="12" width="30" height="27" rx="2" />
      <path d="M9 19h30M16 8v6M32 8v6" />
      <path d="M15 27h18l-3-3M33 33H15l3 3" />
    </>
  ),
  // стіл із гостями та ціною
  group: (
    <>
      <circle cx="24" cy="20" r="6" />
      <circle cx="11" cy="26" r="3.5" />
      <circle cx="37" cy="26" r="3.5" />
      <path d="M8 40h32M14 34h20" />
    </>
  ),
  // ящики на складі
  stock: (
    <>
      <path d="M9 22h14v14H9zM25 22h14v14H25zM17 8h14v14H17z" />
      <path d="M13 29h6M29 29h6M21 15h6" />
    </>
  ),
  // прайс-аркуш із позначками
  services: (
    <>
      <path d="M12 6h24v36H12z" />
      <path d="M18 16l2 2 4-4M18 26l2 2 4-4M18 36l2 2 4-4M28 16h4M28 26h4M28 36h4" />
    </>
  ),
  // огранований камінь: усе в одному
  pro: (
    <>
      <path d="M24 8l14 10-14 22L10 18z" />
      <path d="M10 18h28M24 8l-5 10 5 22 5-22z" />
    </>
  ),
};

export default function ProductIcon({ slug, size = 56 }: { slug: string; size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center border border-white/20 bg-white/[0.03]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" width={size * 0.72} height={size * 0.72} fill="none" stroke={G} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {marks[slug]}
      </svg>
    </span>
  );
}
