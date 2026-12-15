import { useEffect, useRef, useState, type ReactNode } from "react";

const assets = "/assets/Graphic Design/Work. Home. Escape.";
const grid = "grid items-start gap-6 md:grid-cols-2 md:gap-8";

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
    <div className="case-cover whe-cover" aria-label="Work. Home. Escape. posters displayed outdoors">
      <Artwork
        file="WorkHomeEscapeMockup.jpg"
        alt="Work. Home. Escape. posters displayed outdoors"
        eager
        className="whe-cover-image"
      />
    </div>
  );
}

export default function WorkHomeEscape({ onClose }: { onClose: () => void }) {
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
        aria-labelledby="whe-project-heading"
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
        <article id="whe-top" className="case-paper graphic-case whe-case" onMouseDown={(event) => event.stopPropagation()}>
          <div className="pointer-events-none sticky top-[clamp(0.5rem,1.5vw,1.25rem)] z-30 -mb-12 flex justify-end px-3 sm:px-5">
            <button type="button" data-close aria-label="Close" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.18)]" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <HeroCover />

          <div className="case-content">
            <section aria-labelledby="whe-project-heading" className="case-intro">
              <div className="min-w-0">
                <p className="case-eyebrow">Travel Posters</p>
                <h1 className="case-title" id="whe-project-heading">Work. Home. Escape.</h1>
                <p className="case-deck">These two posters were created as a series with a single premise: use word and image together to persuade. The design is intentionally versatile, built so the city name and color palette can shift while the structure stays intact.</p>
              </div>
              <dl className="case-meta">
                {[["TYPE", "POSTER, ILLUSTRATION"], ["TOOLS", "ADOBE ILLUSTRATOR"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="the-series">
              <div>
                <Heading id="the-series">01 — The Series</Heading>
                <p className="case-copy mt-5 max-w-3xl">Trains can take you to work, to home, and to escape. The poster makes that argument visually before the reader finishes the headline.</p>
              </div>

              <div className={grid}>
                <div data-enter className="whe-enter-wrap">
                  <div className="course-frame whe-enter">
                    <Artwork file="trains2.png" alt="Work. Home. Escape. Los Angeles poster" className="course-frame-image" />
                  </div>
                </div>
                <div data-enter className="whe-enter-wrap">
                  <div className="course-frame whe-enter" style={{ ["--course-step" as string]: 1 }}>
                    <Artwork file="trains.png" alt="Work. Home. Escape. New York poster" className="course-frame-image" />
                  </div>
                </div>
              </div>

              <p className="case-copy max-w-3xl">The series draws from the visual language of Green New Deal posters and mid-20th century transit propaganda, both of which used bold illustration to make public infrastructure feel exciting rather than utilitarian. The three words of the headline do the conceptual work: work, home, and escape represent the full range of where a train can take you, and together they make the case that public transit is not a last resort but a genuine choice. The bright, saturated colors are deliberate. They signal optimism and a future worth wanting. The gradients across the sky and buildings reference the sunset imagery common in futuristic illustration from the 1940s and 50s, when the idea of a technological future still felt like a promise. Each city gets its own palette but the same structure, so the series reads as unified while still feeling specific to place.</p>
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
