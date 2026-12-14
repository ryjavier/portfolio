import { useEffect, useRef, useState, type ReactNode } from "react";

const assets = "/assets";
const split = "case-split";
const grid = "grid items-start gap-6 md:grid-cols-2 md:gap-8";

const priorities = [
  ["01", "User feed", "A social media–inspired feed where users can interact and post, creating a main media center for everyday learning."],
  ["02", "Group Chats", "A built-in messaging feature to allow users to communicate with one another and stay connected as a community."],
  ["03", "Accessibility", "Designing for a senior audience meant prioritizing readability, usability, and contrast at every decision."],
] as const;

const earlyStages = [
  ["auro-early-competitive.png", "Competitive analysis of language learning platforms", 1184 / 636],
  ["auro-early-ia.png", "Information architecture diagram", 6920 / 4936],
  ["auro-early-lofi.png", "Lo-fi wireframe sketches", 2580 / 840],
] as const;

const wirePanels = [
  ["auro-wire-home.png", "Home page layout variations A and B"],
  ["auro-wire-courses.png", "Courses page with filter sidebar variations"],
] as const;

const finals = [
  {
    file: "AuroworldChat.png",
    alt: "Auroworld virtual classroom with room chat",
    notes: [
      { bold: "Multiple visual cues", rest: "for easy identification", place: "left-0 top-[34%]" },
      { bold: "Large Typography", rest: "to improve legibility", place: "right-0 top-[22%]" },
      { bold: "Large icons", rest: "for easy recognition", place: "right-0 top-[61%]" },
    ],
  },
  {
    file: "AuroworldHome.png",
    alt: "Auroworld home feed with today's schedule",
    notes: [
      { bold: "Simple Navigation", rest: "for clear information hierarchy", place: "left-0 top-[39%]" },
      { bold: "Sidebar", rest: "for quick access", place: "right-0 top-[24%]" },
      { bold: "Consistent three column layout", rest: "for improved predictability", place: "right-0 bottom-[8%]" },
    ],
  },
] as const;

function Artwork({ file, alt, className = "", eager = false }: {
  file: string; alt: string; className?: string; eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <span className={`art-fallback ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={!alt}>{alt}</span>
    : <img className={className} src={`${assets}/${file}`} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />;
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
    <div className="case-cover auro-cover" aria-label="Auroworld product screens">
      <Artwork file="auro-thumb.png" alt="Overlapping Auroworld interface mockups" eager className="auro-cover-image" />
    </div>
  );
}

export default function Auroworld({ onClose }: { onClose: () => void }) {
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
        aria-labelledby="auro-project-heading"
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
        <article id="auro-top" className="case-paper auro-case" onMouseDown={(event) => event.stopPropagation()}>
          <div className="pointer-events-none sticky top-[clamp(0.5rem,1.5vw,1.25rem)] z-30 -mb-12 flex justify-end px-3 sm:px-5">
            <button type="button" data-close aria-label="Close" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.18)]" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <HeroCover />

          <div className="case-content">
            <section aria-labelledby="auro-project-heading" className="case-intro">
              <div className="min-w-0">
                <h1 className="case-title" id="auro-project-heading">AUROWORLD</h1>
                <p className="case-subtitle">Senior focused language learning platform</p>
                <p className="case-deck">A language learning platform designed to make digital education more accessible, intuitive, and engaging for older adults.</p>
              </div>
              <dl className="case-meta">
                {[["ROLE", "PRODUCT DESIGNER"], ["DURATION", "4 MONTHS"], ["PROJECT", "DESIGN RESEARCH GROUP"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="ai-mockup">
              <div className={`${grid} md:items-center`}>
                <div>
                  <Heading id="ai-mockup">From AI Mockup to<br />Human centered UI</Heading>
                  <p className="case-copy mt-5 md:pr-[12%]">The team shared AI-generated interface mockups to communicate the product vision: a social feed, calendar, and messaging for instructors and learners. Those screens became a springboard for a human-centered UI, refined around accessibility, clarity, and the everyday needs of older adults.</p>
                </div>
                <div data-enter className="auro-enter-wrap">
                  <div className="auro-overlap auro-enter" aria-label="Early AI-generated interface mockups">
                    <div className="auro-overlap-back">
                      <Artwork file="auro-ai-1.png" alt="AI-generated home feed and calendar mockup" />
                    </div>
                    <div className="auro-overlap-front">
                      <Artwork file="auro-ai-2.png" alt="AI-generated messages mockup" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-6 sm:space-y-8" aria-labelledby="priorities">
              <Heading id="priorities">Our priorities</Heading>
              <ol className="auro-priority-grid">
                {priorities.map(([number, title, body]) => (
                  <li key={title} className="case-card auro-priority relative grid content-end px-[7%] pb-7 pt-24">
                    <span className="challenge-number absolute left-5 top-8 -rotate-90" aria-hidden="true">{number}</span>
                    <h3 className="case-subheading text-white">{title}</h3>
                    <p className="case-copy mt-3">{body}</p>
                  </li>
                ))}
              </ol>
            </section>

            <Divider />

            <section className="space-y-6 sm:space-y-8" aria-labelledby="early">
              <div className={split}>
                <Heading id="early">Early Stages</Heading>
                <p className="case-copy">This included competitive analysis, diagrams, and rough sketches.</p>
              </div>
              <div data-enter className="auro-enter-wrap">
                <ul className="auro-early-grid auro-enter">
                  {earlyStages.map(([file, alt, ratio], index) => (
                    <li key={file} className="auro-early-item" style={{ ["--auro-step" as string]: index, ["--ratio" as string]: ratio }}>
                      <Artwork file={file} alt={alt} className="auro-frame" />
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className={`${grid} md:items-start`} aria-labelledby="communication">
              <div>
                <Heading id="communication">Communication is key</Heading>
                <p className="case-copy mt-5 md:pr-[12%]">Early prototypes helped translate my ideas into tangible designs, giving the team a shared visual reference and ensuring we were aligned on the direction. I explored multiple layouts and interface variations to present different approaches and gather feedback before moving forward.</p>
              </div>
              <div data-enter className="auro-enter-wrap">
                <div className="auro-wire-board auro-enter" aria-label="Annotated wireframe explorations">
                  {wirePanels.map(([file, alt], index) => (
                    <div key={file} className="auro-wire-col" style={{ ["--auro-step" as string]: index }}>
                      <Artwork file={file} alt={alt} className="auro-wire-frame" />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <Divider />

            <div data-enter className="auro-enter-wrap">
              <div className="auro-video auro-enter">
                <div className="auro-laptop-screen">
                <video
                  className="auro-video-player"
                  autoPlay
                  loop
                  muted
                  playsInline
                  disablePictureInPicture
                  disableRemotePlayback
                  controlsList="nodownload nofullscreen noremoteplayback"
                  tabIndex={-1}
                  onContextMenu={(event) => event.preventDefault()}
                  aria-label="Auroworld final design walkthrough"
                >
                  <source src={`${assets}/auroworld.mov`} type="video/mp4" />
                  <source src={`${assets}/auroworld.mov`} type="video/quicktime" />
                </video>
                </div>
                <div className="auro-laptop-base" aria-hidden="true" />
              </div>
            </div>

            <section className="space-y-10 sm:space-y-14" aria-labelledby="final-design">
              <div className={`${split} py-[clamp(1.5rem,4vw,3.5rem)]`}>
                <Heading id="final-design">Simplicity meets functionality</Heading>
                <p className="case-copy">The goal was to keep the experience simple while incorporating the features the team envisioned. Users could easily enroll in courses, view their calendars and classes, message classmates and instructors, and customize accessibility settings.</p>
              </div>
              {finals.map((screen) => (
                <figure key={screen.file} data-enter className="auro-enter-wrap auro-final">
                  <div className="auro-final-frame auro-enter relative">
                    <div className="auro-final-shot">
                      <Artwork file={screen.file} alt={screen.alt} className="auro-final-image" />
                    </div>
                    {screen.notes.map((note, index) => (
                      <p key={note.bold} className={`auro-callout ${note.place}`} style={{ ["--auro-step" as string]: index }}><strong>{note.bold}</strong> {note.rest}</p>
                    ))}
                  </div>
                </figure>
              ))}
            </section>

            <Divider />

            <section aria-labelledby="takeaways">
              <Heading id="takeaways">Key Takeaways</Heading>
              <p className="case-copy case-large mt-5 max-w-[921px]"><strong>Accessible and modern design</strong> are not competing priorities. Auroworld challenged me to consider <strong>how visual appeal, usability, and accessibility could work together</strong> to create a more approachable learning experience for older adults. The project reinforced the importance of <strong>putting user needs at the center of every design decision.</strong></p>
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
