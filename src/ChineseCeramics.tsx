import { useEffect, useRef, useState, type ReactNode } from "react";

const assets = "/assets/Graphic Design/ChineseCeramicsCase";
const split = "case-split";
const grid = "grid items-start gap-6 md:grid-cols-2 md:gap-8";

const publicationPages = [
  ["ChineseCeramicsLookingGuide.jpg", "Looking guide cover and opening spread"],
  ["Chinese Ceramics Looking Guide2.jpg", "Looking guide interior spread 2"],
  ["Chinese Ceramics Looking Guide3.jpg", "Looking guide interior spread 3"],
  ["Chinese Ceramics Looking Guide4.jpg", "Looking guide interior spread 4"],
  ["Chinese Ceramics Looking Guide5.jpg", "Looking guide interior spread 5"],
  ["Chinese Ceramics Looking Guide6.jpg", "Looking guide interior spread 6"],
  ["Chinese Ceramics Looking Guide7.jpg", "Looking guide interior spread 7"],
  ["Chinese Ceramics Looking Guide8.jpg", "Looking guide interior spread 8"],
] as const;

function Artwork({ file, alt, className = "", eager = false }: {
  file: string; alt: string; className?: string; eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <span className={`art-fallback ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={!alt}>{alt}</span>
    : <img className={className} src={encodeURI(`${assets}/${file}`)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />;
}

function Divider() {
  return <div className="case-rule" aria-hidden="true" />;
}

function Heading({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return <h2 id={id} className={`case-heading ${className}`}>{children}</h2>;
}

function useEnterReveal(scroller: { current: HTMLElement | null }) {
  useEffect(() => {
    const scrollEl = scroller.current;
    if (!scrollEl) return;
    const targets = [...scrollEl.querySelectorAll<HTMLElement>("[data-enter]")];
    if (!targets.length) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      targets.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const pending = new Set(targets);
    const revealOne = (node: HTMLElement) => {
      if (!pending.has(node)) return;
      const view = scrollEl.getBoundingClientRect();
      const box = node.getBoundingClientRect();
      if (box.top < view.bottom - 48 && box.bottom > view.top + 48) {
        node.classList.add("is-in");
        pending.delete(node);
      }
    };
    const revealVisible = () => {
      pending.forEach(revealOne);
      if (!pending.size) scrollEl.removeEventListener("scroll", revealVisible);
    };
    revealVisible();
    scrollEl.addEventListener("scroll", revealVisible, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) revealOne(entry.target);
      }
      if (!pending.size) observer.disconnect();
    }, { root: scrollEl, threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    targets.forEach((node) => observer.observe(node));
    return () => {
      observer.disconnect();
      scrollEl.removeEventListener("scroll", revealVisible);
    };
  }, [scroller]);
}

function HeroCover() {
  return (
    <div className="case-cover ceramics-cover" aria-label="Color, Culture, and Chemistry looking guide cover">
      <Artwork
        file="thumbnailChinese.png"
        alt="Chinese Ceramics Looking Guide — Color, Culture and Chemistry"
        eager
        className="ceramics-cover-image"
      />
    </div>
  );
}

export default function ChineseCeramics({ onClose }: { onClose: () => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  useEnterReveal(scroller);

  useEffect(() => {
    const node = scroller.current;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    node?.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !node) return;
      const focusable = [...node.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])")].filter((item) => !item.closest("dialog") && item.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [onClose]);

  return (
    <div className="case-overlay">
      <div className="case-overlay-scrim" />
      <div
        ref={scroller}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ceramics-project-heading"
        tabIndex={-1}
        className="case-overlay-scroll"
        onScroll={(event) => {
          const active = document.activeElement;
          if (!(active instanceof HTMLElement) || active === event.currentTarget || !event.currentTarget.contains(active)) return;
          const view = event.currentTarget.getBoundingClientRect();
          const box = active.getBoundingClientRect();
          if (box.bottom < view.top || box.top > view.bottom) event.currentTarget.focus({ preventScroll: true });
        }}
        onMouseDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX > bounds.right - 20) return;
          onClose();
        }}
      >
        <article id="ceramics-top" className="case-paper graphic-case ceramics-case" onMouseDown={(event) => event.stopPropagation()}>
          <div className="pointer-events-none sticky top-[clamp(0.5rem,1.5vw,1.25rem)] z-30 -mb-12 flex justify-end px-3 sm:px-5">
            <button type="button" data-close aria-label="Close" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.18)]" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <HeroCover />

          <div className="case-content">
            <section aria-labelledby="ceramics-project-heading" className="case-intro">
              <div className="min-w-0">
                <p className="case-eyebrow">Museum Looking Guide</p>
                <h1 className="case-title" id="ceramics-project-heading">Color, Culture, and Chemistry</h1>
                <p className="case-deck">A museum-grade looking guide for K–12 visitors — balancing scholarly content with engaging design and interactive looking prompts for Lehigh University Art Galleries.</p>
              </div>
              <dl className="case-meta">
                {[["TYPE", "PUBLICATION, BROCHURE DESIGN"], ["CLIENT", "LEHIGH UNIVERSITY ART GALLERIES"], ["TOOLS", "INDESIGN, ILLUSTRATOR"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="ideation">
              <div>
                <Heading id="ideation">01 — Ideation & Moodboard</Heading>
                <p className="case-copy mt-5 max-w-3xl">Before touching layout software, the process started with competitive analysis — collecting existing museum looking guides from institutions including MoMA, the Saint Louis Art Museum, and smaller gallery programs. Key patterns emerged: alternating accent colors, generous negative space, zoomed close-up cutouts, activity boxes, and accessible typography. These became the guiding design principles.</p>
              </div>

              <div data-enter className="ceramics-enter-wrap">
                <div className="course-frame ceramics-enter">
                  <Artwork file="chineseCaseMoodboard.png" alt="Moodboard — competitive analysis of museum looking guides" className="course-frame-image" />
                </div>
              </div>

              <div>
                <p className="case-eyebrow">Moodboard — competitive audit of museum K–12 looking guides</p>
                <p className="case-copy mt-5 max-w-3xl">Across every reference, two patterns stood out: strong alternating color fields that create visual rhythm, and “A Closer Look” zoomed-in cutouts that reward careful observation.</p>
                <p className="case-copy mt-4 max-w-3xl">From the moodboard, a set of design decisions crystallized: two main alternating colors (warm brown and cream), Chinese character dynasty labels as typographic anchors, transparent-background object photography, and Looking Prompts as the primary interactive device. The guide needed to feel both educational and genuinely beautiful — something a visitor would want to hold onto after the exhibition.</p>
              </div>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="sketching">
              <div className={split}>
                <Heading id="sketching">02 — Sketching</Heading>
                <p className="case-copy">With the design language defined, the next step was mapping the full publication layout through hand sketching. Each panel of the folded brochure was roughed out: the cover with a large ceramic object and vertical “Looking Guide” spine text, the table of contents spread, and the individual artifact pages.</p>
              </div>

              <article className={`${grid} md:items-center`}>
                <div data-enter className="ceramics-enter-wrap">
                  <div className="course-frame ceramics-enter">
                    <Artwork file="ChineseCaseSkecthes.JPG" alt="Hand sketches — brochure layout thumbnails" className="course-frame-image" />
                  </div>
                </div>
                <div>
                  <Heading>Thumbnail Sketches</Heading>
                  <p className="case-eyebrow mt-3">Mapping every panel before opening InDesign</p>
                  <p className="case-copy mt-5">Sixteen thumbnail sketches mapped the front cover, inside spreads, and back cover — including alternate cover compositions, dynasty character placement, and multiple artifact page structures. Key decisions made at this stage: a vertical “Looking Guide” label on the cover spine, the “A Closer Look” column running along the right edge of odd pages, and the LUAG logo anchoring the bottom left of the front and back covers.</p>
                  <p className="case-copy mt-4">Font candidates were also identified during sketching: Trade Gothic Next was selected for its balance of editorial authority and readability at small sizes.</p>
                </div>
              </article>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-12" aria-labelledby="final-design">
              <div>
                <Heading id="final-design">03 — Final Design</Heading>
                <p className="case-copy mt-5 max-w-3xl">The final publication is an 8-panel folded brochure structured around three thematic sections — Early Decorations, Colored Glazes, and Influences of Trade — each anchored to a specific Chinese dynasty. Every spread pairs a large artifact photograph with dynasty typography in Chinese characters, “A Closer Look” close-up cutouts, and Looking Prompts designed to encourage observation rather than test knowledge. The warm brown and cream palette creates a cohesive visual identity that references the earth and glaze tones of the ceramics themselves.</p>
              </div>

              <div>
                <p className="case-eyebrow">Full publication</p>
                <p className="case-copy mt-3 max-w-3xl">Color, Culture and Chemistry: Kiln and Glaze Technology in Chinese Ceramics · Spring 2026 · Lehigh University Art Galleries</p>
              </div>

              <div className="course-report">
                <div className="course-pdf-frame">
                  <iframe
                    title="Color, Culture and Chemistry looking guide PDF"
                    src={`${encodeURI(`${assets}/ChineseCeramicsLookingGuide.pdf`)}#view=FitH`}
                    className="course-pdf"
                  />
                </div>
              </div>

              <div className="ceramics-page-grid">
                {publicationPages.map(([file, alt], index) => (
                  <div key={file} data-enter className="ceramics-enter-wrap">
                    <div className="course-frame ceramics-enter bg-white" style={{ ["--course-step" as string]: index % 4 }}>
                      <Artwork file={file} alt={alt} className="course-frame-image" />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <footer className="pb-4 text-center">
              <button
                type="button"
                className="case-link"
                onClick={() => {
                  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
                  scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                Back to top
              </button>
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
}
