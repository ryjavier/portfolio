import { useEffect, useLayoutEffect, useRef, useState, type AnimationEvent as ReactAnimationEvent, type CSSProperties, type ReactNode } from "react";

const assets = "/assets";
const grid = "grid items-start gap-6 md:grid-cols-2 md:gap-8";
const split = "case-split";
const notes = [
  ["b09bf.png", 0, 27, 137, 139, 49.2, 47.24, 198.4, 195.28],
  ["8ceae.png", 122, 85, 137, 138, 49.2, 48.22, 198.4, 196.05],
  ["5f435.png", 235, 0, 138, 139, 48.02, 47.24, 196.83, 195.28],
  ["9f818.png", 269, 100, 138, 138, 48.02, 48.22, 196.83, 196.05],
  ["96401.png", 397, 29, 137, 140, 48.8, 47.24, 198.4, 195.28],
] as const;

const screens = [
  { src: "/assets/29f42.png", alt: "Published lessons app screen" },
  { src: "/assets/95b1b.png", alt: "Continue learning app screen" },
  { src: "/assets/60882.png", alt: "Translation exercise app screen" },
  { src: "/assets/336a4.png", alt: "Recommended lessons app screen" },
  { src: "/assets/749e7.png", alt: "Lesson activity app screen" },
  { src: "/assets/58398.png", alt: "Member profile app screen" },
];

const positions = ["left", "center", "right"] as const;

function PhoneImage({ screen }: { screen: (typeof screens)[number] }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className="art-fallback">{screen.alt}</div> : (
    <img src={screen.src} alt={screen.alt} draggable={false} onError={() => setFailed(true)} />
  );
}

function PhoneShowcase() {
  const [visibleScreens, setVisibleScreens] = useState([5, 0, 1]);
  const [isMoving, setIsMoving] = useState(false);
  const timer = useRef(0);
  const scheduleNext = useRef<() => void>(() => {});
  const finishedMove = useRef(false);

  useEffect(() => {
    let alive = true;
    const queue = () => {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => {
        if (!alive) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          queue();
          return;
        }
        finishedMove.current = false;
        setIsMoving(true);
      }, 5000);
    };
    scheduleNext.current = queue;
    queue();
    return () => {
      alive = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  const finishMove = (event: ReactAnimationEvent<HTMLDivElement>) => {
    if (event.animationName !== "fade-left" || finishedMove.current) return;
    finishedMove.current = true;
    setVisibleScreens(([, center, right]) => [center, right, (right + 1) % screens.length]);
    setIsMoving(false);
    scheduleNext.current();
  };

  const shown = isMoving
    ? [
        { screenIndex: visibleScreens[0], position: "left", motion: "is-exiting" },
        { screenIndex: visibleScreens[1], position: "center", motion: "is-moving" },
        { screenIndex: visibleScreens[2], position: "right", motion: "is-moving" },
        { screenIndex: (visibleScreens[2] + 1) % screens.length, position: "enter", motion: "is-entering" },
      ]
    : visibleScreens.map((screenIndex, index) => ({ screenIndex, position: positions[index], motion: "" }));

  return (
    <div className="showcase" aria-label="Mobile app screen showcase">
      <div className="carousel" aria-live="off">
        <div className="carousel-floor" aria-hidden="true" />
        {shown.map(({ screenIndex, position, motion }) => (
          <div
            className={`phone phone-${position}${motion ? ` ${motion}` : ""}`}
            key={screens[screenIndex].src}
            onAnimationEnd={motion === "is-exiting" ? finishMove : undefined}
          >
            <div className="phone-face">
              <PhoneImage screen={screens[screenIndex]} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Art({ file, alt, ratio, className = "", variant = "image", style, eager = false, step }: {
  file: string; alt: string; ratio: string; className?: string; variant?: "image" | "wipe" | "note" | "cover";
  style?: CSSProperties; eager?: boolean; step?: number;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`case-art relative min-w-0 ${className}`} data-reveal={variant} data-step={step}
      style={{ aspectRatio: ratio, ...style }}>
      {failed ? <div className="art-fallback">{alt}</div> : (
        <img className="case-art-image block size-full object-cover" src={`${assets}/${file}`} alt={alt}
          loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} />
      )}
    </figure>
  );
}

function Divider() {
  return <div className="case-rule" aria-hidden="true" />;
}

const lofiScreens = ["b4f11.png", "8206d.png", "06745.png", "eb2d9.png"];

function LoFiCarousel() {
  const loop = [...lofiScreens, ...lofiScreens];
  return (
    <div className="lofi" aria-roledescription="carousel" aria-label="Low-fidelity prototype screens">
      <div className="lofi-track">
        {loop.map((file, i) => (
          <div className="lofi-slide" key={`${file}-${i}`} aria-hidden={i >= lofiScreens.length || undefined}>
            <Art file={file} alt={i < lofiScreens.length ? `Low-fidelity prototype screen ${(i % lofiScreens.length) + 1}` : ""} ratio="393 / 852" className="prototype-art" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`case-heading ${className}`}>{children}</h2>;
}

function Feature({ title, children, file, alt, imageFirst = false, phone = false }: {
  title: string; children: ReactNode; file: string; alt: string; imageFirst?: boolean; phone?: boolean;
}) {
  return (
    <section className={`${grid} md:items-center${phone ? " feature-phone-row" : ""}`}>
      <div className={imageFirst ? "md:col-start-2 md:row-start-1" : ""}>
        <Heading>{title}</Heading>
        <p className="case-copy mt-4">{children}</p>
      </div>
      <Art file={file} alt={alt} ratio={file === "62f24.png" ? "292 / 352" : "1206 / 2622"}
        className={`mx-auto w-full ${file === "62f24.png" ? "max-w-[292px]" : " feature-phone max-w-[381px]"} ${imageFirst ? "md:col-start-1 md:row-start-1" : ""}`} />
    </section>
  );
}

function useScrollArt(root: { current: HTMLElement | null }, scroller: { current: HTMLElement | null }) {
  useLayoutEffect(() => {
    const scope = root.current;
    const scrollEl = scroller.current;
    if (!scope || !scrollEl) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = Array.from(scope.querySelectorAll<HTMLElement>("[data-reveal]"));
    const progress = new WeakMap<HTMLElement, number>();
    let frame = 0;
    const clamp = (value: number) => Math.min(1, Math.max(0, value));
    const update = () => {
      frame = 0;
      const view = scrollEl.getBoundingClientRect();
      const height = scrollEl.clientHeight;
      const viewport = view.top + height * 0.95;
      const bounds = items.map((item) => (item.closest<HTMLElement>("[data-note-board]") ?? item).getBoundingClientRect());
      items.forEach((item, index) => {
        const { top, bottom, height: size } = bounds[index];
        if (!size) return;
        const type = item.dataset.reveal;
        const stagger = type === "note" ? Number(item.dataset.step) * 0.28 : 0;
        const distance = Math.min(size * (type === "wipe" ? 0.8 : 0.65), height * 0.42);
        const raw = (viewport - top) / distance - stagger;
        const next = media.matches || type === "cover" || bottom < view.top ? 1 :
          Math.max(progress.get(item) ?? 0, clamp(raw));
        progress.set(item, next);
        const eased = next * next * (3 - 2 * next);
        item.style.setProperty("--reveal", String(eased));
        const travel = clamp((view.top + height - top) / (height + size));
        item.style.setProperty("--shift", `${media.matches ? 0 : (travel - 0.5) * -20}px`);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scrollEl.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(scope);
    return () => {
      cancelAnimationFrame(frame);
      scrollEl.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
      observer.disconnect();
    };
  }, [root, scroller]);
}

export default function CaseStudy({ onClose }: { onClose: () => void }) {
  const scroller = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  useScrollArt(root, scroller);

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
        aria-labelledby="project-heading"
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
        <article ref={root} id="top" className="case-paper" onMouseDown={(event) => event.stopPropagation()}>
          <div className="pointer-events-none sticky top-[clamp(0.5rem,1.5vw,1.25rem)] z-30 -mb-12 flex justify-end px-3 sm:px-5">
            <button type="button" data-close aria-label="Close" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.18)]" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <Art file="993d9.png" alt="Three Lingua app screens on an orange background" ratio="1197 / 620" variant="cover" eager className="case-cover" />

          <div className="case-content">
            <section aria-labelledby="project-heading" className="case-intro">
              <div className="min-w-0">
                <h1 className="case-title" id="project-heading">LINGUA</h1>
                <p className="case-subtitle">Language learning app</p>
                <p className="case-deck">A mobile-first language-learning application designed for immigrant households. The platform emphasizes practical, context-specific learning modules and user-created lesson sets, helping learners build language skills for underrepresented languages.</p>
              </div>
              <dl className="case-meta">
                {[["ROLE", "PRODUCT CONCEPT FOUNDER"], ["DURATION", "4 MONTHS"], ["PROJECT", "LEHIGH CAPSTONE"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />
            <section className="space-y-12 sm:space-y-16">
              <div className={split}>
                <Heading>An experience<br />far too common</Heading>
                <p className="case-copy">As the son of immigrants, I knew all too well the challenges of being your family’s translator. Turns out, so do a large majority of immigrants. This is where I began; asking others from immigrant households about their experiences of being bilingual.</p>
              </div>
              <div className={grid}>
                {[
                  ["23fd3.svg", "“It's hard to ask for help, because I can't always understand what's being said or what they're asking me to do.”"],
                  ["0eb38.svg", "“I feel overwhelmed when I have to translate everything, especially when it's medical or formal and I'm not fully sure of the words.”"],
                ].map(([file, quote]) => <blockquote className="case-quote flex items-start gap-4" key={file}><img width="23" height="23" className="shrink-0" src={`${assets}/${file}`} alt="" /><p>{quote}</p></blockquote>)}
              </div>
            </section>

            <section className="space-y-6 sm:space-y-8">
              <Heading>The Challenge</Heading>
              <div className={grid}>
                {[
                  "Existing language-learning apps did not adequately address the everyday communication needs of bilingual and immigrant learners",
                  "Existing language-learning apps lacked adequate representation of the dialects and linguistic variations commonly spoken within U.S. communities",
                ].map((challenge, index) => <div className="case-card relative grid content-end px-[7%] pb-7 pt-24" key={challenge}>
                  <span className="challenge-number absolute left-5 top-8 -rotate-90">0{index + 1}</span>
                  <p className="case-copy">{challenge}</p>
                </div>)}
              </div>
            </section>

            <Divider />
            <section className="space-y-6 sm:space-y-7">
              <div className={split}>
                <Heading>The User Research</Heading>
                <p className="case-copy">I identified user personas and created user journeys to represent my audience. This helped me think of how my app could help address the challenge I initially identified</p>
              </div>
              <div className="grid items-end gap-5 sm:grid-cols-[281fr_724fr]">
                <Art file="52f9d.png" alt="User persona profiles" ratio="281 / 497" className="research-art mx-auto w-full max-w-[340px] sm:max-w-none" />
                <Art file="4e0c4.png" alt="User journey map" ratio="724 / 370" className="research-art" />
              </div>
              <div className={`${grid} md:items-center`}>
                <p className="case-copy">Affinity diagrams helped me identify the main pain points and start thinking about the core features of the app to address those points.</p>
                <div className="relative aspect-[534/238]" data-note-board role="group" aria-label="Affinity diagram">
                  {notes.map(([file, x, y, width, height, cropX, cropY, cropW, cropH], index) => (
                    <div className="absolute" key={file} style={{ left: `${x / 5.34}%`, top: `${y / 2.38}%`, width: `${width / 5.34}%` }}>
                      <Art file={file} alt={`Affinity diagram note ${index + 1}`} ratio={`${width}/${height}`} variant="note" step={index}
                        style={{ "--crop-x": `-${cropX}%`, "--crop-y": `-${cropY}%`, "--crop-w": `${cropW}%`, "--crop-h": `${cropH}%` } as CSSProperties}
                        className="note-art" />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <Divider />
            <section className="space-y-4">
              <div className={grid}>
                <div>
                  <Heading>Design Exploration</Heading>
                  <p className="case-copy mt-5">I raced to a white board and put all my ideas into an information architecture diagram. Some ideas were great... but maybe out of the scope for this project. For another time!</p>
                </div>
                <Art file="d2a01.png" alt="Hand-drawn information architecture sitemap for Lingua" ratio="482 / 368" variant="wipe" />
              </div>
              <div className={`${grid} md:items-center`}>
                <Art file="50ede.png" alt="Early wireframe sketches for the language-learning app" ratio="489 / 419" />
                <p className="case-copy">The IA diagram helped me translate my design concept into an initial wireframe sketch. From the wireframe sketch, I moved onto a low fidelity prototype to start A/B Testing.</p>
              </div>
            </section>

            <section className="space-y-14 sm:space-y-20">
              <Heading className="text-center">Low Fidelity Prototyping</Heading>
              <LoFiCarousel />
            </section>

            <div className="case-bridge">
              <div className={grid}>
                <div><h3 className="case-subheading">Expert and Community Feature</h3><p className="case-copy case-small mt-3">App-provided and user-created learning units offer multiple vocabulary-learning activities designed to <strong>reinforce retention, accommodate different learning styles, and support practical language development</strong></p></div>
                <div><h3 className="case-subheading">Content Creation</h3><p className="case-copy case-small mt-3">An intuitive interface allows users to create custom learning units for others to access and study through interactive flashcards, focusing on <strong>community-driven and interactive learning</strong></p></div>
              </div>

              <section className="space-y-7">
                <div className={split}><Heading>Usability Testing</Heading><p className="case-copy">I had about 15 individuals of various backgrounds to test for usability and flow.</p></div>
                <div className="grid grid-cols-2 gap-4 md:gap-12">
                  {[
                    ["80%", "of users tested stated that the navigation bar was confusing and did not match their mental models"],
                    ["70%", "of users tested found the search function confusing or unclear in its placement and behavior"],
                  ].map(([number, text]) => (
                    <div className="case-card p-[clamp(0.875rem,2vw,2rem)]" key={number}>
                      <p className="case-stat">{number}</p>
                      <p className="case-stat-copy">{text}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <Heading>How I knew where to draw the line</Heading>
                <p className="case-copy case-large mt-5 max-w-[921px]">User testing revealed that participants couldn't <strong>decipher what the navigation icons represented</strong>, and labels like "Make" didn't <strong>align with their mental schemas</strong>. <strong>Clearer labels and more familiar iconography</strong> became the top design priority for the next phase.</p>
              </section>
            </div>

            <Divider />
            <section className="space-y-3">
              <Heading className="text-center">The Final Design</Heading>
              <PhoneShowcase />
            </section>

            <div className="feature-stack">
              <Feature title="Design System" file="62f24.png" alt="Lingua design system swatches and components" imageFirst>
                A design system and reusable component library ensured visual consistency across the interface. Using AI tools such as Canva Make, I developed a cohesive UI with consistent styling and components.
              </Feature>
              <Feature phone title="Clearer Navigation" file="95b1b.png" alt="Lingua’s Explore tab and revised navigation">
                A <strong>refined navigation bar</strong> made the app’s structure and features easier to understand. <strong>Expert- and community-created labels</strong> were moved directly onto individual units, making their sources clearer while allowing users to filter units through a separate filter option.
              </Feature>
              <Feature phone title="Jump back in" file="749e7.png" alt="Lingua home screen with progress and a daily streak" imageFirst>
                The home screen features a <strong>daily streak</strong> to motivate consistent learning, alongside <strong>recently accessed units with progress bars</strong> to encourage users to continue where they left off.
              </Feature>
              <Feature phone title="Creating Lessons" file="29f42.png" alt="Lingua Create tab with published lessons and drafts">
                Units were renamed to “Lessons” for easier comprehension. The <strong>Create tab</strong> organizes published lessons and drafts in one place, making it easier for creators to manage their content and share lessons with the community.
              </Feature>
            </div>

            <Divider />
            <section>
              <Heading>Key Takeaways</Heading>
              <ul className="case-copy case-large mt-5 max-w-[921px] list-disc space-y-2 pl-[clamp(1.125rem,4vw,3rem)]">
                <li><strong>User testing reveals perspectives beyond your own.</strong> Seeing how others interpret and interact with the app helps identify usability gaps and opportunities for improvement.</li>
                <li><strong>Navigation and labeling matter more than expected</strong><b>.</b> Clear menus, labels, and content organization play a significant role in helping users understand an app and move through it intuitively.</li>
              </ul>
              <div className="case-presentation mx-auto mt-[clamp(2rem,7vw,6rem)] grid max-w-[880px] gap-4 sm:grid-cols-[auto_1fr] sm:items-end">
                <p className="case-caption order-last sm:order-first">Me at my Capstone Presenation</p>
                <Art file="def59.png" alt="Ryan Javier presenting the Lingua capstone project" ratio="800 / 654" className="presentation-art" />
              </div>
            </section>
            <footer className="pb-4 text-center">
              <button type="button" className="case-link" onClick={() => { if (document.activeElement instanceof HTMLElement) document.activeElement.blur(); scroller.current?.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top</button>
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
}
