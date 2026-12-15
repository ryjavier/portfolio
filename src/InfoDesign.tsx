import { useEffect, useRef, useState, type ReactNode } from "react";

const assets = "/assets/Graphic Design/InfoDesign";
const grid = "grid items-start gap-6 md:grid-cols-2 md:gap-8";

const posters = [
  {
    id: "data-portraits",
    file: "Stress.jpg",
    heading: "01 — Data Portraits",
    eyebrow: "Reaching Out: Stress in Students",
    body: "Inspired by Giorgia Lupi’s concept of data portraiture, this piece turns survey responses about student stress into individual visual portraits. Lehigh students were asked about their stress frequency, its sources, and how they cope. Rather than a bar chart or a table, each response becomes a figure, its posture, surroundings, and visual elements encoded with that student’s data. The clouds represent stress volume, the hands around the figure visualize external pressures like school and jobs, and the abstract forms below encode coping mechanisms. The result is a poster where you can read individual stories and see collective patterns at the same time.",
    note: "Data portraiture asks: what if every data point had a face? The challenge was building a visual language specific enough to encode real values, but expressive enough to feel like a person.",
    flip: false,
  },
  {
    id: "filipino-nurse",
    file: "FilipinoNurse.jpg",
    heading: "02 — The Filipino American Nurse",
    eyebrow: "Occupational Patterns of Filipinos in America",
    body: "This poster traces a pattern that starts in post-WWII U.S. policy and ends in a COVID-19 ICU ward. After the war, the U.S. faced a shortage of nurses and opened immigration pathways specifically to recruit Filipino medical workers. Decades later, Filipino Americans represent a disproportionately large share of the nursing workforce, a concentration that made them one of the hardest-hit groups during the pandemic. The poster uses U.S. Census Bureau data to map occupational categories across Asian ethnic groups, visualizing how Filipino Americans cluster in healthcare in a way no other group does. A hexagonal map of the U.S. adds geographic dimension, showing where that concentration lives and works.",
    note: "The numbers from the Census Bureau do not explain themselves. The poster’s job was to show not just what the data says, but why it looks the way it does and what it cost.",
    flip: true,
  },
  {
    id: "farm-siege",
    file: "Palestine.jpg",
    heading: "03 — Farm Siege",
    eyebrow: "Ecocide in the Gaza Strip",
    body: "Before October 7, 2023, Gaza exported thousands of tons of olive oil, strawberries, and dates each year. Since the siege began, 75% of the agricultural land that 560,000 Palestinians depend on has been destroyed or made unusable. This poster was designed to make those numbers land. Satellite imagery taken from the same coordinates in 2022, 2023, and 2024 shows the physical transformation of the land. Pictograms replace abstractions, giving scale to losses measured in hectares and tons. The goal was not neutrality but clarity: to turn statistics about environmental destruction into something a reader could actually see and feel.",
    note: "",
    flip: false,
  },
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
    <div className="case-cover info-cover" aria-label="Three information design posters displayed in frames">
      <Artwork
        file="InfoDesign.jpg"
        alt="Three information design posters displayed in frames"
        eager
        className="info-cover-image"
      />
    </div>
  );
}

export default function InfoDesign({ onClose }: { onClose: () => void }) {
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
        aria-labelledby="info-project-heading"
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
        <article id="info-top" className="case-paper graphic-case info-case" onMouseDown={(event) => event.stopPropagation()}>
          <div className="pointer-events-none sticky top-[clamp(0.5rem,1.5vw,1.25rem)] z-30 -mb-12 flex justify-end px-3 sm:px-5">
            <button type="button" data-close aria-label="Close" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.18)]" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <HeroCover />

          <div className="case-content">
            <section aria-labelledby="info-project-heading" className="case-intro">
              <div className="min-w-0">
                <p className="case-eyebrow">Information Design</p>
                <h1 className="case-title" id="info-project-heading">Story Through Numbers</h1>
                <p className="case-deck">Each of these posters was designed around a single question: how do you make numbers feel like a story? Across three projects, the challenge was to find a visual structure that matched the emotional weight of the subject.</p>
              </div>
              <dl className="case-meta">
                {[["TYPE", "INFOGRAPHIC, POSTER"], ["TOOLS", "ILLUSTRATOR, INDESIGN"], ["CLASS", "INFORMATION DESIGN"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />

            {posters.map((poster, index) => {
              const media = (
                <div data-enter className="info-enter-wrap">
                  <div className="course-frame info-enter" style={{ ["--course-step" as string]: index % 2 }}>
                    <Artwork file={poster.file} alt={poster.eyebrow} className="course-frame-image" />
                  </div>
                </div>
              );
              const copy = (
                <div>
                  <Heading id={poster.id}>{poster.heading}</Heading>
                  <p className="case-eyebrow mt-3">{poster.eyebrow}</p>
                  <p className="case-copy mt-5">{poster.body}</p>
                  {poster.note ? <p className="case-copy mt-4">{poster.note}</p> : null}
                </div>
              );
              return (
                <section key={poster.id} className="space-y-8 sm:space-y-10" aria-labelledby={poster.id}>
                  <article className={`${grid} md:items-center`}>
                    {poster.flip ? <>{copy}{media}</> : <>{media}{copy}</>}
                  </article>
                  {index < posters.length - 1 ? <Divider /> : null}
                </section>
              );
            })}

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
