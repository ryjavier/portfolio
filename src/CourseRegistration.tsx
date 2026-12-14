import { useEffect, useRef, useState, type ReactNode } from "react";

const assets = "/assets/CourseRegistration";
const split = "case-split";
const grid = "grid items-start gap-6 md:grid-cols-2 md:gap-8";

const oldScreenNotes = [
  {
    place: "left-0 top-[3%]",
    body: <><strong>Stretched images</strong> and a dated layout signal <strong>low maintenance</strong></>,
  },
  {
    place: "right-0 top-[26%]",
    body: <><strong>Unclear criteria</strong> make searching harder than it should be</>,
  },
  {
    place: "left-0 top-[40%]",
    body: <><strong>Weak hierarchy</strong> leaves students unsure where to start</>,
  },
  {
    place: "right-0 top-[58%]",
    body: <><strong>Extra filters</strong> slow students down before results appear</>,
  },
  {
    place: "left-0 top-[74%]",
    body: <><strong>No calendar</strong> to catch <strong>overlapping</strong> classes in time</>,
  },
] as const;

const researchBlocks = [
  {
    file: "image36.png",
    title: <>Who Touches<br />The System</>,
    body: "We mapped undergrads, graduate and exchange students, faculty, staff, and parents to see where friction concentrates. Personas covered teachers, full-time, international, and exchange students so we designed for the full audience.",
    flip: false,
  },
  {
    file: "image20.png",
    title: <>Meet Danny<br />Love</>,
    body: "A fourth-year student who wants easy courses, has low system familiarity, and just wants enrollment done so he can plan his travels.",
    flip: true,
  },
  {
    file: "user_journey_2.png",
    title: <>The Dip<br />In The Plan</>,
    body: "Across Explore, Plan, Pre-Enroll, and Enroll, frustration peaked during planning. That stage became the interaction to fix.",
    flip: false,
  },
] as const;

const finalInsights = [
  ["01", "Maybe I Was Wrong", "Students preferred a neutral brown over blue. Green and red accents handled actions, and the multi-window layout stayed open."],
] as const;

const outcomes = [
  ["usersurvey3.png", "Enrollment ease after redesign"],
  ["usersurvey2.png", "Task completion speed after redesign"],
] as const;

const stats = [
  ["80%", "completed tasks faster than expected"],
  ["90%", "rated enrollment Easy or Very Easy"],
] as const;

function Artwork({ file, alt, className = "", eager = false }: {
  file: string; alt: string; className?: string; eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <span className={`art-fallback ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={!alt}>{alt}</span>
    : <img className={className} src={`${assets}/${encodeURIComponent(file)}`} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />;
}

function Divider() {
  return <div className="case-rule" aria-hidden="true" />;
}

function Heading({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return <h2 id={id} className={`case-heading ${className}`}>{children}</h2>;
}

function InsightCards({ items }: { items: readonly (readonly [string, string, string])[] }) {
  return (
    <ol className={`grid gap-4 sm:gap-6 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
      {items.map(([number, title, body]) => (
        <li key={title} className="case-card relative grid content-end px-[7%] pb-7 pt-24">
          <span className="challenge-number absolute left-5 top-5" aria-hidden="true">{number}</span>
          <h3 className="case-subheading text-white">{title}</h3>
          <p className="case-copy mt-3">{body}</p>
        </li>
      ))}
    </ol>
  );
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
    <div className="case-cover course-cover" aria-label="Course Registration research and design collage">
      <Artwork
        file="Frame 5 (1).png"
        alt="Course Registration portal research and interface collage"
        eager
        className="course-cover-image"
      />
    </div>
  );
}

export default function CourseRegistration({ onClose }: { onClose: () => void }) {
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
        aria-labelledby="course-project-heading"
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
        <article id="course-top" className="case-paper course-case" onMouseDown={(event) => event.stopPropagation()}>
          <div className="pointer-events-none sticky top-[clamp(0.5rem,1.5vw,1.25rem)] z-30 -mb-12 flex justify-end px-3 sm:px-5">
            <button type="button" data-close aria-label="Close" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.18)]" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <HeroCover />

          <div className="case-content">
            <section aria-labelledby="course-project-heading" className="case-intro">
              <div className="min-w-0">
                <h1 className="case-title" id="course-project-heading">Course Registration portal</h1>
                <p className="case-subtitle">Portal Redesign</p>
                <p className="case-deck">Redesigning university course enrollment to cut student friction through research, prototyping, and validated design.</p>
              </div>
              <dl className="case-meta">
                {[["ROLE", "UX RESEARCHER & UI DESIGNER"], ["DURATION", "3 MONTHS"], ["CLIENT", "SINGAPORE UNIVERSITY OF TECHNOLOGY AND DESIGN"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="user-research">
              <div className="case-card p-[clamp(0.875rem,2vw,2rem)]">
                <h2 id="user-research" className="case-subheading text-white">Recreating an experience</h2>
                <p className="case-copy mt-4 max-w-2xl">Turning a shared frustration into a better way to register for courses.</p>
              </div>

              <div className={split}>
                <Heading>Start With<br />The Friction</Heading>
                <p className="case-copy">Two Singaporeans, two Hong Kongers, and one American. Despite our different backgrounds and experiences, we shared one frustration: navigating course registration.</p>
              </div>

              <figure data-enter className="course-enter-wrap course-old" aria-label="Legacy course registration interface with annotated pain points">
                <div className="course-old-frame course-enter relative">
                  <div className="course-old-shot">
                    <Artwork file="OldScreen.png" alt="Original Schedule of Classes search interface" className="course-old-image" />
                  </div>
                  {oldScreenNotes.map((note, index) => (
                    <p key={index} className={`course-callout ${note.place}`} style={{ ["--course-step" as string]: index }}>
                      {note.body}
                    </p>
                  ))}
                </div>
              </figure>

              <div>
                <Heading>A Problem Worth Solving</Heading>
                <p className="case-copy mt-5 max-w-3xl">We wanted to determine whether our frustrations reflected a broader student experience. Through surveys with more than 30 students, we established a baseline and uncovered a common challenge.</p>
                <div className={`${grid} mt-6 md:items-center`}>
                  <div className="case-card grid content-center p-[clamp(0.875rem,2vw,2rem)]">
                    <p className="case-stat">84%</p>
                    <p className="case-stat-copy">of students surveyed rated first-time enrollment as Difficult or Very Difficult.</p>
                  </div>
                  <div data-enter className="course-enter-wrap">
                    <div className="course-frame course-enter bg-white">
                      <Artwork file="usersurvey.png" alt="Survey results showing most students rated first-time enrollment as Difficult or Very Difficult" className="course-frame-image object-contain" />
                    </div>
                  </div>
                </div>
              </div>

              {researchBlocks.map((block, index) => {
                const media = (
                  <div data-enter className="course-enter-wrap">
                    <div className="course-frame course-enter" style={{ ["--course-step" as string]: index % 2 }}>
                      <Artwork file={block.file} alt="" className="course-frame-image" />
                    </div>
                  </div>
                );
                const copy = (
                  <div>
                    <Heading>{block.title}</Heading>
                    <p className="case-copy mt-5">{block.body}</p>
                  </div>
                );
                return (
                  <article key={block.file} className={`${grid} md:items-center`}>
                    {block.flip ? <>{copy}{media}</> : <>{media}{copy}</>}
                  </article>
                );
              })}
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="lo-fi">
              <div>
                <Heading id="lo-fi">A/B Testing</Heading>
                <p className="case-copy mt-5 max-w-3xl">We prototyped a dual-panel layout: courses beside a live schedule that updates as sections are selected. Testing showed that users disliked a schedule hidden by default. Ranking what mattered when picking classes shaped what we surfaced in high fidelity.</p>
              </div>
              <div data-enter className="course-enter-wrap">
                <div className="course-lofi-pair course-enter" aria-label="Lo-fi wireframe explorations">
                  <div className="course-frame">
                    <Artwork file="image8.png" alt="Lo-fi wireframe A — course list and schedule combined view" className="course-frame-image" />
                  </div>
                  <div className="course-frame">
                    <Artwork file="image30.png" alt="Lo-fi wireframe B — conflict notice and collapsed schedule" className="course-frame-image" />
                  </div>
                </div>
              </div>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-12" aria-labelledby="final-design">
              <div className={split}>
                <Heading id="final-design">One Screen.<br />No Surprises.</Heading>
                <p className="case-copy">Browsing, section selection, and schedule visualization live together. Conflicts surface immediately instead of after submit.</p>
              </div>

              <InsightCards items={finalInsights} />

              <article className={`${grid} md:items-center`}>
                <div data-enter className="course-enter-wrap">
                  <div className="course-frame course-enter">
                    <Artwork file="BigSchedule.png" alt="Final UI — full weekly schedule with filters and enrolled courses" className="course-frame-image" />
                  </div>
                </div>
                <div>
                  <Heading>Filters, Calendar,<br />And Cart</Heading>
                  <p className="case-copy mt-5">Pillar and Term filters, a live weekly calendar, and enrolled courses share one screen so students can plan before committing.</p>
                </div>
              </article>

              <figure data-enter className="course-enter-wrap space-y-3">
                <div className="course-frame course-enter">
                  <Artwork file="Step_1A_Computer_Vision.png" alt="Final UI — course detail with student reviews and section selection" className="course-frame-image" />
                </div>
                <figcaption className="case-caption text-center">Ratings, sections, and a live schedule panel</figcaption>
              </figure>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="outcomes">
              <div className={split}>
                <Heading id="outcomes">From Hard<br />To Easy</Heading>
                <p className="case-copy">Follow-up surveys measured speed and clarity against the original system.</p>
              </div>

              <div className={grid}>
                {outcomes.map(([file, caption], index) => (
                  <figure key={file} data-enter className="course-enter-wrap space-y-3">
                    <div className="course-frame course-enter bg-white" style={{ ["--course-step" as string]: index }}>
                      <Artwork file={file} alt={caption} className="course-frame-image object-contain" />
                    </div>
                    <figcaption className="case-caption text-center">{caption}</figcaption>
                  </figure>
                ))}
              </div>

              <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                {stats.map(([number, label]) => (
                  <li key={number} className="case-card relative grid content-end px-[7%] pb-7 pt-20">
                    <p className="case-stat">{number}</p>
                    <p className="case-copy mt-3">{label}</p>
                  </li>
                ))}
              </ul>

              <InsightCards items={[["01", "Validating Our Solution", "84% once rated enrollment difficult. After the redesign, 90% called it easy — driven by live schedule feedback and clear conflict handling."]]} />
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
