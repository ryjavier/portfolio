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
  ["", "Maybe I Was Wrong", "Students preferred a neutral brown over blue. Green and red accents handled actions, and the multi-window layout stayed open."],
] as const;

const outcomes = [
  [
    "usersurvey3.png",
    "Enrollment ease after redesign",
    "80% faster than expected, 20% much faster than expected",
  ],
  [
    "usersurvey2.png",
    "Task completion speed after redesign",
    "10% of users surveyed said moderate easiness to figure out course enrollment, 70% easy, 20% very easy",
  ],
] as const;

const stats = [
  ["80%", "faster than expected"],
  ["70%", "rated enrollment Easy"],
] as const;

const rankScores = [
  ["Content", "2.5"],
  ["Teaching", "1.6"],
  ["Workload", "1.5"],
  ["Difficulty", "1.4"],
  ["Satisfaction", "1.0"],
  ["Grading", "0.8"],
  ["Job Oriented", "0.8"],
  ["Would Recommend", "0.6"],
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
        <li
          key={title}
          className={`case-card relative px-[clamp(1.25rem,3vw,2rem)] ${
            number
              ? "grid content-end pb-7 pt-24"
              : "course-insight-plain py-[clamp(1.25rem,2.5vw,1.75rem)]"
          }`}
        >
          {number ? <span className="challenge-number absolute left-5 top-5" aria-hidden="true">{number}</span> : null}
          <h3 className="case-subheading text-white">{title}</h3>
          <p className="case-copy mt-3 max-w-3xl">{body}</p>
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
                <p className="case-deck">Redesigning the university course registration experience to reduce student friction and improve usability through user research, iterative prototyping, and user-centered design.</p>
              </div>
              <dl className="case-meta">
                {[["ROLE", "UX RESEARCHER & UI DESIGNER"], ["DURATION", "3 MONTHS"], ["CLIENT", "SINGAPORE UNIVERSITY OF TECHNOLOGY AND DESIGN"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="user-research">
              <div className={split}>
                <Heading id="user-research">Start With<br />The Friction</Heading>
                <p className="case-copy">Two Singaporeans, two Hong Kongers, and me, an American, all on one team. Despite our different backgrounds and experiences, we shared one frustration: navigating course registration. We first started at the existing portal.</p>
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
                <Heading id="lo-fi">Testing what works</Heading>
                <p className="case-copy mt-5 max-w-3xl">Through A/B testing, we compared two layout variations to determine which better supported students during course registration. One explored a dual-panel layout, pairing course listings with a live schedule that updated as sections were selected. Testing revealed that users preferred having their schedules visible by default rather than hidden behind an interaction. These findings informed our information hierarchy and shaped the final high-fidelity design.</p>
              </div>

              <div data-enter className="course-enter-wrap">
                <div className="course-ab-compare course-enter" aria-label="Design A collapsible schedule versus Design B tabbed schedule">
                  <figure className="course-ab-option">
                    <figcaption className="course-ab-label">Design A — Collapsible schedule</figcaption>
                    <div className="course-ab-pair">
                      <div className="course-frame">
                        <Artwork file="DesignA1.png" alt="Design A — course list with schedule collapsed" className="course-frame-image" />
                      </div>
                      <div className="course-frame">
                        <Artwork file="DesignA2.png" alt="Design A — course list with schedule drawer expanded" className="course-frame-image" />
                      </div>
                    </div>
                  </figure>
                  <figure className="course-ab-option">
                    <figcaption className="course-ab-label">Design B — Tabbed course and schedule</figcaption>
                    <div className="course-ab-pair">
                      <div className="course-frame">
                        <Artwork file="designB-course.png" alt="Design B — Course tab with section selection" className="course-frame-image" />
                      </div>
                      <div className="course-frame">
                        <Artwork file="designB-schedule.png" alt="Design B — Schedule tab with weekly grid" className="course-frame-image" />
                      </div>
                    </div>
                  </figure>
                </div>
              </div>

              <div className="course-rank-block">
                <p className="case-copy max-w-3xl">Testing asked students to rank what they found most important to their course selection decisions.</p>
                <div className="case-card course-rank-card mt-6 p-[clamp(0.875rem,2vw,2rem)]">
                  <div className="course-rank-head">
                    <span>Label</span>
                    <span>Score</span>
                  </div>
                  <ul className="course-rank-list">
                    {rankScores.map(([label, score]) => (
                      <li key={label}>
                        <span>{label}</span>
                        <span>{score}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-12" aria-labelledby="final-design">
              <div>
                <Heading id="final-design">The Final Design:<br />One Screen. No Surprises.</Heading>
                <p className="case-copy mt-5 max-w-3xl">Rather than forcing students to switch between tabs or expand and collapse panels, we brought everything into one unified view. Course browsing, section selection, and schedule visualization now live side by side, allowing students to make informed decisions and spot scheduling conflicts in real time.</p>
              </div>

              <article className={`${grid} md:items-center`}>
                <div data-enter className="course-enter-wrap">
                  <div className="course-frame course-enter">
                    <Artwork file="BigSchedule.png" alt="Final UI — full weekly schedule with filters and enrolled courses" className="course-frame-image" />
                  </div>
                </div>
                <div>
                  <Heading>Filters, Calendar,<br />And Cart</Heading>
                  <p className="case-copy mt-5">Pillar, Term, and schedule filters tailored to the university context, a live weekly calendar, and enrolled courses share one screen so students can plan before committing.</p>
                </div>
              </article>

              <article className={`${grid} md:items-center`}>
                <div>
                  <Heading>Course<br />Information</Heading>
                  <p className="case-copy mt-5">Ratings surface shared class sentiment, a Friends feature helps students enroll together, Add to Cart supports an enroll-all flow, and Enroll offers a quick enroll from the page.</p>
                </div>
                <div data-enter className="course-enter-wrap">
                  <div className="course-frame course-enter">
                    <Artwork file="Step_1A_Computer_Vision.png" alt="Final UI — course detail with ratings, friends, cart, and enroll actions" className="course-frame-image" />
                  </div>
                </div>
              </article>

              <InsightCards items={finalInsights} />
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="outcomes">
              <Heading id="outcomes">Validating our final design</Heading>

              <div className={grid}>
                {outcomes.map(([file, title, detail], index) => (
                  <figure key={file} data-enter className="course-enter-wrap space-y-3">
                    <div className="course-frame course-enter bg-white" style={{ ["--course-step" as string]: index }}>
                      <Artwork file={file} alt={title} className="course-frame-image object-contain" />
                    </div>
                    <figcaption className="space-y-2 text-center">
                      <p className="case-caption">{title}</p>
                      <p className="case-copy">{detail}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>

              <div className="course-outcome-callouts">
                {stats.map(([number, label]) => (
                  <div key={number} className="case-card course-outcome-stat px-[clamp(1.25rem,3vw,2rem)] py-[clamp(1.25rem,2.5vw,1.75rem)]">
                    <p className="case-stat">{number}</p>
                    <p className="case-copy mt-3">{label}</p>
                  </div>
                ))}
                <div className="case-card course-outcome-insight course-insight-plain px-[clamp(1.25rem,3vw,2rem)] py-[clamp(1.25rem,2.5vw,1.75rem)]">
                  <h3 className="case-subheading text-white">Validating Our Solution</h3>
                  <p className="case-copy mt-3 max-w-3xl">84% once rated enrollment difficult. After the redesign, 90% called it easy — driven by live schedule feedback and clear conflict handling.</p>
                </div>
              </div>

              <div className="course-report">
                <p className="case-caption text-center">Report on our process, our design, and our findings</p>
                <div className="course-pdf-frame mt-5">
                  <iframe
                    title="Report on our process, our design, and our findings"
                    src={`${assets}/UIUX_Report1.pdf#view=FitH`}
                    className="course-pdf"
                  />
                </div>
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
