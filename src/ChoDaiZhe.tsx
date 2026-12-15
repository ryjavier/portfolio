import { useEffect, useRef, useState, type ReactNode } from "react";

const assets = "/assets/Graphic Design/CardRedesign";
const split = "case-split";
const grid = "grid items-start gap-6 md:grid-cols-2 md:gap-8";

const improvements = [
  [
    "01",
    "Branding consistency",
    "The current box is printed on paper stock and feels noticeably different from the hand-feel of the engraved wood cards. A next version would bring the packaging closer to the cards materially and visually, using laser-engraved wood or chipboard with a burned finish so the box reads as part of the same object rather than a commercial wrapper around it.",
  ],
  [
    "02",
    "Color for readability",
    "The engraved wood finish looks intentional but makes it harder to distinguish suits quickly during play. Adding color — through paint fill, laser-scored color inlay, or a printed card version — would make the suit system immediately legible and open palette choices that echo the cultural references on each card.",
  ],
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
    <div className="case-cover chodai-cover" aria-label="Cho Dai Zhe packaging, rulebook, and engraved wood cards">
      <Artwork
        file="thumbnail.jpg"
        alt="Cho Dai Zhe box, rulebook, and laser-engraved birch wood cards"
        eager
        className="chodai-cover-image"
      />
    </div>
  );
}

export default function ChoDaiZhe({ onClose }: { onClose: () => void }) {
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
        aria-labelledby="chodai-project-heading"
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
        <article id="chodai-top" className="case-paper graphic-case chodai-case" onMouseDown={(event) => event.stopPropagation()}>
          <div className="pointer-events-none sticky top-[clamp(0.5rem,1.5vw,1.25rem)] z-30 -mb-12 flex justify-end px-3 sm:px-5">
            <button type="button" data-close aria-label="Close" className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white text-black shadow-[0_2px_12px_rgba(0,0,0,0.18)]" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <HeroCover />

          <div className="case-content">
            <section aria-labelledby="chodai-project-heading" className="case-intro">
              <div className="min-w-0">
                <p className="case-eyebrow">Playing Card Redesign</p>
                <h1 className="case-title" id="chodai-project-heading">Cho Dai Zhe</h1>
                <p className="case-deck">Cho Dai Dee, known in English as Big Deuce, rebuilt from scratch with imagery from a modern Asian American childhood — grounded in cultural memory, filtered through a personal lens.</p>
              </div>
              <dl className="case-meta">
                {[["TYPE", "PRODUCT DESIGN, PACKAGING"], ["MEDIUM", "LASER ENGRAVED BIRCH WOOD"], ["TOOLS", "ILLUSTRATOR & TROTEC CUTTER"]].map(([label, value]) => (
                  <div className="case-meta-row" key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="sketches">
              <div>
                <Heading id="sketches">01 — Sketches</Heading>
                <p className="case-copy mt-5 max-w-3xl">The first round of sketches explored how to adapt the traditional suit tiles of Cho Dai Dee into a new visual system. Two directions were explored simultaneously: one set reimagining the animal and direction tiles with detailed character illustrations, and another rethinking the numbered Wan tiles with illustrated objects from Asian American daily life.</p>
              </div>

              <article className={`${grid} md:items-center`}>
                <div data-enter className="chodai-enter-wrap">
                  <div className="course-frame chodai-enter">
                    <Artwork file="InitialSketches.jpg" alt="Initial card sketches exploring animal and direction tiles" className="course-frame-image" />
                  </div>
                </div>
                <div>
                  <Heading>First Iteration</Heading>
                  <p className="case-eyebrow mt-3">Animal and direction tiles with Chinese characters</p>
                  <p className="case-copy mt-5">The first pass explored a more literal adaptation, keeping the zodiac animals and cardinal direction tiles but redrawing them with more detailed illustration. Chinese characters were integrated directly into the card face to reinforce the cultural reference. While the direction was compelling, the tile system felt too close to the original game and left less room to introduce the personal imagery that drove the concept.</p>
                  <p className="case-copy mt-4">The pivot came from asking a simpler question: what images would a first-generation Asian American actually recognize on a card? The answer was everyday, not mythological.</p>
                </div>
              </article>

              <article className={`${grid} md:items-center`}>
                <div>
                  <Heading>Settled Direction</Heading>
                  <p className="case-eyebrow mt-3">Wan tiles redrawn around modern Asian American objects</p>
                  <p className="case-copy mt-5">The final sketch direction focused on the numbered Wan tile structure, with each card featuring an illustrated object from modern Asian American life: bubble tea, a Vita soy milk carton, a Kumon workbook, and others. The vintage Chinese card format, with its stacked layout and character labels, was retained as the structural reference, giving the new imagery a familiar visual frame.</p>
                </div>
                <div data-enter className="chodai-enter-wrap">
                  <div className="course-frame chodai-enter" style={{ ["--course-step" as string]: 1 }}>
                    <Artwork file="sketches.jpg" alt="Final sketch direction with Wan tiles and modern Asian American imagery" className="course-frame-image" />
                  </div>
                </div>
              </article>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="prototyping">
              <div className={split}>
                <Heading id="prototyping">02 — Prototyping</Heading>
                <p className="case-copy">Before committing to the final material, a working prototype was built in Adobe Illustrator to test the card layout at scale and verify that the game logic held up under real play conditions.</p>
              </div>
              <div data-enter className="chodai-enter-wrap">
                <div className="course-frame chodai-enter">
                  <Artwork file="WorkingPrototype.JPG" alt="Working Illustrator prototype of the full card deck" className="course-frame-image" />
                </div>
              </div>
              <div>
                <Heading>Working Prototype</Heading>
                <p className="case-eyebrow mt-3">Built in Illustrator, tested at the table</p>
                <p className="case-copy mt-5 max-w-3xl">The full deck was laid out in Adobe Illustrator and printed as a paper prototype. The cards were then used for actual playtesting sessions of Cho Dai Dee with the new imagery in place. This round of testing confirmed that the suit hierarchy translated clearly to the new objects, and that the card values were readable during fast play. Minor spacing and sizing adjustments were made based on how the cards felt held in hand.</p>
              </div>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-12" aria-labelledby="final-design">
              <div>
                <Heading id="final-design">03 — Final Design</Heading>
                <p className="case-copy mt-5 max-w-3xl">With the prototype validated, the deck was taken to production using the Trotec laser cutter in the Lehigh design lab. Each card was engraved onto birch wood sheets, translating the Illustrator artwork into a physical object with a texture and weight that matched the tactile nature of the game.</p>
              </div>

              <article className={`${grid} md:items-center`}>
                <div data-enter className="chodai-enter-wrap">
                  <div className="course-frame chodai-enter">
                    <Artwork file="cards.jpg" alt="Finished laser engraved birch wood cards fanned out" className="course-frame-image" />
                  </div>
                </div>
                <div>
                  <Heading>Production</Heading>
                  <p className="case-eyebrow mt-3">Laser engraved on birch wood with the Trotec cutter</p>
                  <p className="case-copy mt-5">The Illustrator files were sent directly to the Trotec laser cutter, which engraved each card face into birch wood sheets. The wood grain added a texture that complemented the vintage card aesthetic without requiring additional finishing. Cards were then individually cut and sanded to a consistent size.</p>
                </div>
              </article>

              <article className={`${grid} md:items-center`}>
                <div>
                  <Heading>Packaging</Heading>
                  <p className="case-eyebrow mt-3">Printed branding and chipboard box with rulebook</p>
                  <p className="case-copy mt-5">A custom chipboard box was constructed to house the finished deck alongside a printed rulebook. The branding and labeling were printed separately and applied to the box faces, creating a complete packaged product. The rulebook walks players through the rules of Cho Dai Dee adapted for the new deck, including the updated suit hierarchy and any rule modifications introduced during playtesting.</p>
                </div>
                <div data-enter className="chodai-enter-wrap">
                  <div className="course-frame chodai-enter" style={{ ["--course-step" as string]: 1 }}>
                    <Artwork file="packaging.jpg" alt="Finished deck branding and chipboard box packaging with rulebook" className="course-frame-image" />
                  </div>
                </div>
              </article>

              <div data-enter className="chodai-enter-wrap">
                <div className="course-frame chodai-enter" style={{ ["--course-step" as string]: 2 }}>
                  <Artwork file="ThumbnailSketch.png" alt="Cho Dai Zhe complete set with box, rulebook, and engraved cards" className="course-frame-image" />
                </div>
              </div>
            </section>

            <Divider />

            <section className="space-y-8 sm:space-y-10" aria-labelledby="future">
              <div>
                <Heading id="future">04 — Future Improvements</Heading>
                <p className="case-copy mt-5 max-w-3xl">The current deck is a strong first version, but two areas stand out as the most impactful next steps for a refined edition.</p>
              </div>
              <ol className="grid gap-4 sm:gap-6 md:grid-cols-2">
                {improvements.map(([number, title, body]) => (
                  <li key={title} className="case-card relative grid content-end px-[7%] pb-7 pt-24">
                    <span className="challenge-number absolute left-5 top-5" aria-hidden="true">{number}</span>
                    <h3 className="case-subheading text-white">{title}</h3>
                    <p className="case-copy mt-3">{body}</p>
                  </li>
                ))}
              </ol>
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
