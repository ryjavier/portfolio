import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const assets = "/assets";
const split = "case-split";
const grid = "grid items-start gap-6 md:grid-cols-2 md:gap-8";

type Layer = [file: string, x: number, y: number, width: number, height: number, alt: string, style?: string];

const heroTop = [
  ["4dd30.png", "Student dashboard"],
  ["b5e65.png", "Learning modules"],
  ["065c3.png", "Metapartner chat options"],
  ["e7af4.png", "Module workspace"],
] as const;

const heroBottom = [
  ["35c61.png", "Class and module cards"],
  ["8fd93.png", "Module details"],
  ["16fd5.png", "Student class view"],
] as const;

const personas: Layer[] = [
  ["a2394.png", 0, 22, 263, 449, "Student personas"],
  ["05cf2.png", 164, 20, 263, 451, "Instructor personas"],
  ["daaf4.png", 336, 0, 263, 464, "Administrator personas"],
];

const flows: Layer[] = [
  ["17cf1.png", 757, 12, 331, 77, "Administrator user flow"],
  ["dc3ca.png", 0, 12, 362, 217, "Student user flow"],
  ["0560f.png", 349, 0, 411.607, 214, "Instructor user flow"],
];

const metapartner: Layer[] = [
  ["b747f.png", 0, 37, 338, 287, "Metapartner logo", "logo-crop"],
  ["b1225.png", 84.127, 85.233, 939.321, 385.901, "Metapartner workspace in perspective", "screen perspective"],
];

const toolbox: Layer[] = [
  ["0802f.png", 130, 0, 735, 460, "Learning module and its integrated tools", "tool-main"],
  ["1fac9.png", 746, 303, 260, 245, "Module help guide", "tool-crop guide"],
  ["d5dba.png", 0, 80, 260, 246, "Module notes", "tool-crop notes"],
];

const sharedDesign: Layer[] = [
  ["78e93.png", 0, 0, 351, 219, "Administrator interface", "screen left-shadow"],
  ["547be.png", 78, 0, 352, 219, "Instructor interface", "screen left-shadow"],
  ["25ca9.png", 155, 0, 347, 216, "Student interface", "screen"],
];

const classManagement: Layer[] = [
  ["b77f5.png", 303, 0, 250, 226, "Instructor learning objectives", "screen"],
  ["3fd81.png", 107, 78, 249, 225, "Instructor participant statistics", "screen"],
  ["78bee.png", 0, 200, 257, 219, "Instructor participant management", "screen"],
];

const features = [
  ["Goal Setting", "Help set and revise learning goals and provide feedback on how to achieve those goals"],
  ["Monitoring", "Accessible at all times for the user to monitor their current progress and revise learning plans"],
  ["Reflection", "Provide space for user to reflect on their usage of AI and how to apply their learning in real world contexts"],
] as const;

const audiences = [
  ["Students", "Students have access to classes and modules for learning, and Metapartner for AI assistance.", "23fd3.svg", "#005eab"],
  ["Instructors", "Teachers can create and assign learning modules for students. Teachers can also use AI to help revise their modules.", "a5345.svg", "#249cff"],
  ["Admin", "Admin can manage classes, providing permissions to teachers and students.", "dcbd6.svg", "#90cdff"],
] as const;

const views = [
  ["Dashboard View", "4dd30.png", "A centralized dashboard featuring a clear call to action, progress metrics, and currently enrolled courses encourages students to stay engaged, continue their learning, and monitor their progress."],
  ["Class View", "16fd5.png", "Dedicated To-Do and Recent Announcements sections provide quick access to important updates and upcoming tasks, while easily accessible learning objectives and curriculum help students understand course expectations and stay on track."],
] as const;

function Artwork({ file, alt, className = "", eager = false }: {
  file: string; alt: string; className?: string; eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <span className={`art-fallback ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={!alt}>{alt}</span>
    : <img className={className} src={`${assets}/${file}`} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />;
}

function Collage({ layers, width, height, className = "", children, eager = false }: {
  layers: Layer[]; width: number; height: number; className?: string; children?: ReactNode; eager?: boolean;
}) {
  return (
    <div className={`ai-collage ${className}`} style={{ aspectRatio: `${width} / ${height}` }}>
      <div className="absolute inset-0">
        {layers.map(([file, x, y, w, h, alt, style], index) => (
          <div
            key={file}
            className={`ai-slot ${style ?? ""}`}
            style={{
              left: `${100 * x / width}%`,
              top: `${100 * y / height}%`,
              width: `${100 * w / width}%`,
              height: `${100 * h / height}%`,
              ["--persona-step" as string]: index,
            }}
          >
            <Artwork file={file} alt={alt} eager={eager} />
          </div>
        ))}
      </div>
      {children}
    </div>
  );
}

function HeroCover() {
  const top = [...heroTop, ...heroTop];
  const bottom = [...heroBottom, ...heroBottom];
  return (
    <div className="case-cover ai-cover" aria-label="AI Resolver product screens">
      <div className="ai-hero">
        <div className="ai-hero-row ai-hero-top">
          <div className="ai-hero-track">
            {top.map(([file, alt], index) => (
              <div className="ai-hero-card hero-screen" key={`top-${file}-${index}`} aria-hidden={index >= heroTop.length || undefined}>
                <Artwork file={file} alt={index < heroTop.length ? alt : ""} eager />
              </div>
            ))}
          </div>
        </div>
        <div className="ai-hero-row ai-hero-bottom">
          <div className="ai-hero-track">
            {bottom.map(([file, alt], index) => (
              <div className="ai-hero-card hero-screen" key={`bottom-${file}-${index}`} aria-hidden={index >= heroBottom.length || undefined}>
                <Artwork file={file} alt={index < heroBottom.length ? alt : ""} eager />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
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

export default function AIResolver({ onClose }: { onClose: () => void }) {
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
        aria-labelledby="ai-project-heading"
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
        <article id="ai-top" className="case-paper ai-case" onMouseDown={(event) => event.stopPropagation()}>
          <div className="pointer-events-none sticky top-[clamp(0.5rem,1.5vw,1.25rem)] z-30 -mb-12 flex justify-end px-3 sm:px-5">
            <button type="button" data-close aria-label="Close" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.18)]" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <HeroCover />

          <div className="case-content">
            <section aria-labelledby="ai-project-heading" className="case-intro">
              <div className="min-w-0">
                <h1 className="case-title" id="ai-project-heading">AI Resolver</h1>
                <p className="case-subtitle">Ai-Integrated E-Learning Platform</p>
                <p className="case-deck">Collaborated with an early-stage team to conceptualize and design an AI-powered application, developing its user experience and visual identity</p>
              </div>
              <dl className="case-meta">
                {[["ROLE", "PRODUCT DESIGNER"], ["DURATION", "3 MONTHS"], ["CLIENT", "LEHIGH COLLEGE OF HEALTH"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="brief">
              <div className={split}>
                <Heading id="brief">The Brief</Heading>
                <p className="case-copy">I joined a research team early on in the product’s development. The goal was a an e-learning platform for students to learn how to effectively utilize AI in their learning through direct exposure. The team hoped to integrate their own AI agent, aptly named “Metapartner” to help users in three areas.</p>
              </div>
              <ol className="ai-feature-grid">
                {features.map(([title, body], index) => (
                  <li key={title} className="case-card ai-feature relative grid content-end px-[7%] pb-7 pt-24">
                    <span className="challenge-number absolute left-5 top-8 -rotate-90" aria-hidden="true">0{index + 1}</span>
                    <h3 className="case-subheading text-white">{title}</h3>
                    <p className="case-copy mt-3">{body}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="space-y-6 sm:space-y-8" aria-labelledby="audience">
              <div className={split}>
                <Heading id="audience">The Intended User</Heading>
                <p className="case-copy md:text-right">The team and I identified three main user groups:</p>
              </div>
              <ul className="ai-audience-grid">
                {audiences.map(([name, body, icon, color]) => (
                  <li key={name} style={{ "--audience-color": color } as CSSProperties}>
                    <h3 className="ai-audience-title flex items-center gap-3">
                      <img src={`${assets}/${icon}`} width="23" height="23" alt="" />
                      {name}
                    </h3>
                    <p className="case-copy mt-4">{body}</p>
                  </li>
                ))}
              </ul>
            </section>

            <Divider />

            <section className="space-y-6 sm:space-y-8" aria-labelledby="research">
              <div className={`${grid} md:items-center`}>
                <div className="research-copy">
                  <Heading id="research">All Good Things<br />Come in Threes</Heading>
                  <p className="case-copy mt-5">Working with three primary user groups meant designing for three distinct sets of needs, requiring dedicated research to understand each group&apos;s behaviors, expectations, and pain points and inform three tailored design approaches.</p>
                </div>
                <div data-enter className="ai-enter-wrap">
                  <Collage layers={personas} width={599} height={471} className="ai-personas ai-enter" />
                </div>
              </div>
              <Collage layers={flows} width={1088} height={229} className="ai-flows" />
              <p className="case-subheading">Three users. Three sets of user personas. Three different user flows.</p>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-12" aria-labelledby="metapartner">
              <div className={split}>
                <Heading id="metapartner">The Metapartner</Heading>
                <p className="case-copy">A dedicated tab that provides users with clearly defined chat options for goal setting, progress monitoring, and reflection. Users can also revisit previous conversations to maintain continuity and track their progress.</p>
              </div>
              <div data-enter className="ai-enter-wrap">
                <Collage layers={metapartner} width={1027} height={481} className="ai-meta-art ai-enter">
                  <p className="ai-logo-caption absolute">Yes, I designed the logo too</p>
                </Collage>
              </div>
            </section>

            <div className="ai-mid-stack">
              <section className="space-y-10 sm:space-y-14" aria-labelledby="toolbox">
                <div className={split}>
                  <Heading id="toolbox">The Toolbox</Heading>
                  <p className="case-copy">When completing modules, users can access the Metapartner for guidance, support, or goal adjustments as their learning needs evolve. Integrated access to notes and a help guide allows users to revisit key information and independently navigate challenges without interrupting their progress.</p>
                </div>
                <div data-enter className="ai-enter-wrap">
                  <Collage layers={toolbox} width={1006} height={548} className="ai-tool-art ai-enter" />
                </div>
              </section>

              <section className="space-y-10 sm:space-y-14" aria-labelledby="overview">
                <Heading id="overview" className="text-center">All In One Place</Heading>
                <div className={`${grid} gap-y-14 sm:gap-y-16`}>
                  {views.map(([title, file, body]) => (
                    <article key={title} className="ai-view">
                      <div data-enter className="ai-enter-wrap">
                        <Collage layers={[[file, 0, 0, 524, 327, `${title} of AI Resolver`, "screen"]]} width={524} height={327} className="ai-enter" />
                      </div>
                      <h3 className="case-subheading">{title}</h3>
                      <p className="case-copy">{body}</p>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <Divider />

            <section className="space-y-14 sm:space-y-20">
              <article className={`${grid} md:items-center`}>
                <div>
                  <Heading>Consistent Design for Three Users</Heading>
                  <p className="case-copy mt-4">A shared design system establish visual and functional consistency across the app, ensuring all users experience a cohesive interface regardless of their user group.</p>
                </div>
                <div data-enter className="ai-enter-wrap">
                  <Collage layers={sharedDesign} width={506} height={219} className="ai-consistent ai-enter" />
                </div>
              </article>
              <article className="space-y-6 sm:space-y-8">
                <div>
                  <Heading>Managing a Class</Heading>
                  <p className="case-copy mt-4">Dedicated, clearly organized tabs allow instructors to navigate class management with ease. They can manage assignments and learning objectives, review participant statistics to monitor engagement and progress, and oversee class participants, all from one centralized interface.</p>
                </div>
                <div data-enter className="ai-enter-wrap">
                  <Collage layers={classManagement} width={553} height={419} className="ai-class-art ai-enter mx-auto w-full max-w-[553px]" />
                </div>
              </article>
              <article className={`${grid} md:items-center`}>
                <div>
                  <Heading>Managing an Institution</Heading>
                  <p className="case-copy mt-4">Dedicated tabs streamline administrative workflows by allowing admins to manage class and module access in one centralized location. They can assign access to individual participants or grant institution-wide access, making it easier to oversee enrollment and accommodate different institutional needs.</p>
                </div>
                <div data-enter className="ai-enter-wrap">
                  <Collage layers={[["f0963.png", 0, 0, 320, 401, "Institution class and module access", "institution-screen"]]} width={320} height={401} className="ai-institution ai-enter mx-auto w-full max-w-[320px]" />
                </div>
              </article>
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
