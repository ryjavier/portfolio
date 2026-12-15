import { useCallback, useEffect, useRef, useState } from 'react'
import AIResolver from './AIResolver'
import Auroworld from './Auroworld'
import CaseStudy from './CaseStudy'
import ChineseCeramics from './ChineseCeramics'
import ChoDaiZhe from './ChoDaiZhe'
import CourseRegistration from './CourseRegistration'
import InfoDesign from './InfoDesign'
import MondrianGrid from './MondrianGrid'
import WorkHomeEscape from './WorkHomeEscape'

type CaseId = 'lingua' | 'airesolver' | 'auroworld' | 'course' | 'chodai' | 'ceramics' | 'whe' | 'info'

const greetings = [
  ['en', "Hi, I'm Ryan"],
  ['fil', 'Kumusta, ako si Ryan'],
  ['vi', 'Xin chào, tôi là Ryan'],
  ['ja', 'こんにちは、私は Ryan です'],
] as const

const wideDetails = {
  heading: 'Language learning app',
  role: 'PRODUCT CONCEPT FOUNDER',
  description: 'Bridging the gap between language learning and immigrant contexts and underrepresented languages',
  tags: ['UX', 'CASE STUDY', 'INTERVIEW'],
  wide: true,
}

type Project = {
  title: string
  heading: string
  role?: string
  description: string
  tags: readonly string[]
  wide: boolean
  thumb?: string
}

const graphicThumb = (path: string) => encodeURI(`/assets/Graphic Design/${path}`)

const graphicProjects: Project[] = [
  { title: 'Cho Dai Zhe', heading: 'Playing Card Redesign', description: 'Asian heritage inspired playing cards', tags: ['3D PRODUCT DESIGN', 'PACKAGE DESIGN'], wide: true, thumb: graphicThumb('CardRedesign/thumbnail.jpg') },
  { title: 'Color, Culture, and Chemistry', heading: 'Museum Looking Guide', description: 'A Closer Look at Chinese Ceramics from All Ages', tags: ['BROCHURE', 'PUBLICATION'], wide: true, thumb: graphicThumb('ChineseCeramicsCase/thumbnailChinese.png') },
  { title: 'Work. Home. Escape.', heading: 'Travel Posters', description: 'Golden Age inspired contemporary travel', tags: ['POSTER', 'ILLUSTRATION'], wide: true, thumb: graphicThumb('Work. Home. Escape./WorkHomeEscapeMockup.jpg') },
  { title: 'Brother 1618', heading: 'Type Specimen', description: 'Cocktail menu for a refined and elegant font', tags: ['TYPE SPECIMEN', 'MENU DESIGN'], wide: true, thumb: encodeURI('/assets/Brother1618/brother1618.jpeg') },
  { title: 'Story Through Numbers', heading: 'Information Design', description: 'A visualization of data and numbers', tags: ['INFOGRAPHIC', 'POSTER'], wide: true, thumb: graphicThumb('InfoDesign/InfoDesign.jpg') },
]

const projects: Project[] = [
  { ...wideDetails, title: 'LINGUA' },
  { title: 'AUROWORLD', heading: 'Senior focused langauge learning platform', role: 'PRODUCT DESIGNER', description: 'Creating a language learning platform with accessibility and senior users at its heart', tags: ['UX', 'ACCESSIBILITY', 'COMPETITIVE ANALYSIS'], wide: false },
  { title: 'AI Resolver', heading: 'AI-Integrated E-learning Platform', role: 'PRODUCT DESIGNER', description: 'Integrating AI into modern education', tags: ['UX', 'USEABILITY', 'ARTIFICIAL INTELLIGENCE'], wide: false },
  { title: 'COURSE REGISTRATION PORTAL', heading: 'Course Registration Portal Redesign', role: 'UX RESEARCHER AND UI DESIGNER', description: 'Reimagining the Student Enrollment Experience', tags: ['UX', 'USER RESEARCH', 'PROTOTYPING'], wide: true },
]

const aiThumbLayers = [
  ['4dd30.png', -49, 63, 366, 228],
  ['b5e65.png', 357, 63, 367, 229],
  ['065c3.png', 758, 63, 367, 229],
  ['e7af4.png', 1159, 63, 366, 228],
  ['35c61.png', 13, 342, 366, 228],
  ['8fd93.png', 414, 344, 366, 228],
  ['16fd5.png', 815, 342, 366, 228],
] as const

const aiThumbW = 1197
const aiThumbH = 620

function Image({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className="absolute inset-0 grid place-items-center bg-neutral-200 p-4 text-center text-copy text-neutral-800">{alt || 'Preview unavailable'}</span>
    : <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />
}

function AIResolverThumb() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#f2e6fc]" aria-hidden="true">
      <div className="absolute left-1/2 top-1/2 w-[128%] max-w-none -translate-x-1/2 -translate-y-1/2" style={{ aspectRatio: `${aiThumbW} / ${aiThumbH}` }}>
        {aiThumbLayers.map(([file, x, y, w, h]) => (
          <div
            key={file}
            className="absolute overflow-hidden rounded-[clamp(2px,0.35vw,4px)] shadow-[4px_4px_5.5px_rgba(0,0,0,0.25)]"
            style={{
              left: `${100 * x / aiThumbW}%`,
              top: `${100 * y / aiThumbH}%`,
              width: `${100 * w / aiThumbW}%`,
              height: `${100 * h / aiThumbH}%`,
            }}
          >
            <Image alt="" src={`/assets/${file}`} className="size-full object-cover object-top" />
          </div>
        ))}
      </div>
    </div>
  )
}

function CourseRegistrationThumb() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#bce1ff]" aria-hidden="true">
      <Image
        alt=""
        src={encodeURI('/assets/CourseRegistration/Frame 5 (1).png')}
        className="absolute inset-0 size-full object-cover object-center"
      />
    </div>
  )
}

function Tab({ children }: { children: string }) {
  return (
    <li className="inline-flex h-[30px] items-center justify-center rounded-full bg-[#bce1ff] px-3.5 text-center text-[13px] font-medium leading-none whitespace-nowrap text-[#005eab]">
      {children}
    </li>
  )
}

const roles = ['Product Designer', 'Graphic Designer', 'Artist'] as const
type Role = (typeof roles)[number]

const roleSlugs: Record<Role, string> = {
  'Product Designer': '',
  'Graphic Designer': 'graphic-design',
  Artist: 'art',
}

const roleTitles: Record<Role, string> = {
  'Product Designer': "Ryan Javier's Portfolio",
  'Graphic Designer': 'Graphic Design | Ryan Javier',
  Artist: 'Art | Ryan Javier',
}

const base = import.meta.env.BASE_URL

function roleFromPath(): Role {
  const slug = window.location.pathname.slice(base.length).replace(/\/+$/, '')
  return roles.find(role => roleSlugs[role] === slug) ?? 'Product Designer'
}

function RoleMenu({ role, onChange }: { role: Role; onChange: (role: Role) => void }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <span
      ref={root}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        type="button"
        className="inline-flex items-center gap-[0.22em] font-bold text-[#005eab]"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls="role-menu"
        onClick={(event) => {
          const hoverable = window.matchMedia('(hover: hover) and (pointer: fine)').matches
          if (hoverable && event.detail > 0) return
          setOpen(value => !value)
        }}
        onFocus={() => setOpen(true)}
      >
        {role}
        <svg viewBox="0 0 12 8" aria-hidden="true" className={`h-[0.32em] w-[0.5em] transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div id="role-menu" role="listbox" aria-label="Role" className={`absolute left-0 top-full z-30 min-w-[14rem] pt-2 text-left tracking-normal ${open ? '' : 'pointer-events-none invisible'}`}>
        <div className="overflow-hidden rounded-xl bg-white py-1 shadow-[0_8px_28px_rgba(0,0,0,0.16)]">
          {roles.map(option => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={option === role}
              className={`block w-full px-4 py-2.5 text-left text-[17px] leading-none tracking-[0.04em] text-[#005eab] hover:bg-[#bce1ff] ${option === role ? 'font-bold' : 'font-medium'}`}
              onClick={() => { onChange(option); setOpen(false) }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </span>
  )
}

function PassportStamps() {
  const [{ label, dateTime }] = useState(() => {
    const now = new Date()
    return {
      label: now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase(),
      dateTime: now.toISOString().slice(0, 10),
    }
  })
  const stamps = [
    { src: '/assets/stamp-hong-kong.png', place: '-left-[34%] top-[3%] w-[min(34vw,440px)] -rotate-[7deg]', color: '#34348c', dateTop: '73%' },
    { src: '/assets/stamp-singapore.png', place: '-right-[32%] top-[31%] w-[min(32vw,420px)] rotate-[6deg]', color: '#922e2e', dateTop: '73%' },
    { src: '/assets/stamp-japan.png', place: '-left-[22%] top-[36%] w-[min(26vw,320px)] rotate-[8deg]', color: '#b43434', dateTop: '67%', dateLeft: '42%' },
    { src: '/assets/stamp-ireland.png', place: '-left-[30%] top-[58%] w-[min(30vw,380px)] -rotate-[5deg]', color: '#3a6b45', dateTop: '84%' },
    { src: '/assets/stamp-south-africa.png', place: '-right-[28%] top-[74%] w-[min(30vw,390px)] -rotate-[9deg]', color: '#2e5339', dateTop: '68.5%' },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
      {stamps.map(stamp => (
        <figure key={stamp.src} className={`absolute opacity-50 ${stamp.place}`}>
          <img src={stamp.src} alt="" className="block h-auto w-full" />
          <time dateTime={dateTime} className="absolute -translate-x-1/2 -translate-y-1/2 font-bold leading-none tracking-[0.14em]" style={{ top: stamp.dateTop, left: stamp.dateLeft ?? '50%', color: stamp.color, fontSize: 'clamp(11px, 1.15vw, 15px)' }}>{label}</time>
        </figure>
      ))}
    </div>
  )
}

function ProjectCard({ project, open, cta = 'See Case Study' }: { project: Project; open: () => void; cta?: string }) {
  const { title, wide, heading, role, description, tags, thumb } = project
  const isAI = title === 'AI Resolver'
  const isCourse = title === 'COURSE REGISTRATION PORTAL'
  return (
    <article className={`@container ${wide ? 'md:col-span-2' : ''}`}>
      <button type="button" onClick={open} aria-label={`Preview ${title}`} className={`group relative block w-full overflow-hidden rounded-[min(1.18vw,15px)] bg-neutral-200 aspect-[4/3] ${wide ? 'md:aspect-[1071/579]' : 'md:aspect-[493/439]'}`}>
        {isAI
          ? <AIResolverThumb />
          : isCourse
            ? <CourseRegistrationThumb />
            : thumb || title === 'AUROWORLD'
              ? <Image alt="" src={thumb ?? '/assets/auro-thumb.png'} className="absolute inset-0 size-full object-cover object-center" />
              : <Image alt="" src={wide ? '/assets/81b00.png' : '/assets/481e8.png'} className={wide ? 'absolute -top-[0.04%] left-0 h-[138.76%] w-full max-w-none object-cover' : 'absolute -top-[0.03%] -left-[9.32%] h-[100.05%] w-[118.86%] max-w-none object-cover'} />}
        <span aria-hidden="true" className={`absolute inset-0 grid items-end justify-items-center px-3 pb-[12%] text-center font-medium leading-[1.00035] tracking-[.18em] text-white opacity-100 md:place-items-center md:pb-0 md:opacity-0 md:transition-opacity md:duration-150 md:ease-out md:group-hover:opacity-100 md:group-focus-visible:opacity-100 ${wide ? 'text-overlay-wide' : 'text-overlay'} bg-gradient-to-t from-black/75 via-black/35 to-transparent md:bg-none md:bg-black/55`}>{title}</span>
      </button>
      <div className="mx-[1.4%] mt-5 @min-[760px]:grid @min-[760px]:grid-cols-[minmax(0,1.25fr)_auto_auto] @min-[760px]:items-start @min-[760px]:gap-x-6">
        <div className="flex flex-col gap-3 @min-[760px]:col-start-1 @min-[760px]:row-start-1">
          <h3 className="text-card font-medium leading-tight tracking-[.1em] text-[#005eab]">{heading}</h3>
          {role && <p className="text-kicker font-medium leading-tight tracking-[.08em] text-[#005eab]">{role}</p>}
          <p className="max-w-[18.5rem] text-[16px] font-normal leading-6 tracking-normal">{description}</p>
        </div>
        <ul className="mt-3 hidden flex-wrap items-center gap-1.5 md:flex @min-[760px]:col-start-2 @min-[760px]:row-start-1 @min-[760px]:mt-0 @min-[760px]:gap-2">
          {tags.map(tag => <Tab key={tag}>{tag}</Tab>)}
        </ul>
        <button type="button" onClick={open} aria-label={`${cta}: ${title}`} className="mt-2.5 cursor-pointer whitespace-nowrap text-[22px] font-medium leading-none underline-offset-4 hover:underline focus-visible:underline @min-[760px]:col-start-3 @min-[760px]:row-start-1 @min-[760px]:mt-0">{cta}</button>
      </div>
    </article>
  )
}

export default function App() {
  const [greeting, setGreeting] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [role, setRoleState] = useState<Role>(roleFromPath)
  const [project, setProject] = useState<Project | null>(null)
  const [caseOpen, setCaseOpen] = useState<CaseId | null>(() => {
    if (window.location.hash === '#lingua') return 'lingua'
    if (window.location.hash === '#airesolver') return 'airesolver'
    if (window.location.hash === '#auroworld') return 'auroworld'
    if (window.location.hash === '#course-registration') return 'course'
    if (window.location.hash === '#cho-dai-zhe') return 'chodai'
    if (window.location.hash === '#color-culture-chemistry') return 'ceramics'
    if (window.location.hash === '#work-home-escape') return 'whe'
    if (window.location.hash === '#info-design') return 'info'
    return null
  })
  const [scrolled, setScrolled] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const caseOpenFlag = caseOpen !== null
  const isArtist = role === 'Artist'
  const isGraphic = role === 'Graphic Designer'

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 0))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => setGreeting(i => (i + 1) % greetings.length), 5000)
    return () => window.clearInterval(timer)
  }, [paused])

  useEffect(() => {
    const sync = () => {
      setRoleState(roleFromPath())
      if (window.location.hash === '#lingua') setCaseOpen('lingua')
      else if (window.location.hash === '#airesolver') setCaseOpen('airesolver')
      else if (window.location.hash === '#auroworld') setCaseOpen('auroworld')
      else if (window.location.hash === '#course-registration') setCaseOpen('course')
      else if (window.location.hash === '#cho-dai-zhe') setCaseOpen('chodai')
      else if (window.location.hash === '#color-culture-chemistry') setCaseOpen('ceramics')
      else if (window.location.hash === '#work-home-escape') setCaseOpen('whe')
      else if (window.location.hash === '#info-design') setCaseOpen('info')
      else setCaseOpen(null)
    }
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  useEffect(() => {
    document.title = caseOpen === 'lingua' ? 'LINGUA' : caseOpen === 'airesolver' ? 'AI Resolver' : caseOpen === 'auroworld' ? 'AUROWORLD' : caseOpen === 'course' ? 'Course Registration portal' : caseOpen === 'chodai' ? 'Cho Dai Zhe' : caseOpen === 'ceramics' ? 'Color, Culture, and Chemistry' : caseOpen === 'whe' ? 'Work. Home. Escape.' : caseOpen === 'info' ? 'Story Through Numbers' : roleTitles[role]
  }, [caseOpen, role])

  const setRole = useCallback((next: Role) => {
    setRoleState(next)
    const path = `${base}${roleSlugs[next]}`
    if (window.location.pathname !== path) history.pushState({ role: next }, '', `${path}${window.location.search}`)
  }, [])

  const openCase = useCallback((id: CaseId) => {
    setCaseOpen(id)
    const hash = id === 'lingua' ? '#lingua' : id === 'airesolver' ? '#airesolver' : id === 'auroworld' ? '#auroworld' : id === 'chodai' ? '#cho-dai-zhe' : id === 'ceramics' ? '#color-culture-chemistry' : id === 'whe' ? '#work-home-escape' : id === 'info' ? '#info-design' : '#course-registration'
    const url = `${window.location.pathname}${window.location.search}`
    if (window.location.hash !== hash) history.pushState({ case: id }, '', `${url}${hash}`)
  }, [])

  const closeCase = useCallback(() => {
    setCaseOpen(null)
    const url = `${window.location.pathname}${window.location.search}`
    if (window.location.hash === '#lingua' || window.location.hash === '#airesolver' || window.location.hash === '#auroworld' || window.location.hash === '#course-registration' || window.location.hash === '#cho-dai-zhe' || window.location.hash === '#color-culture-chemistry' || window.location.hash === '#work-home-escape' || window.location.hash === '#info-design') history.replaceState(null, '', url)
  }, [])

  return (
    <div className="bg-white text-black">
      <header className={`sticky top-0 z-20 bg-white transition-shadow duration-200 ${scrolled || caseOpenFlag ? 'shadow-[0_0_11.4px_rgba(0,0,0,.25)]' : ''}`}>
        <div className="mx-auto flex h-[clamp(48px,5vw,56px)] max-w-[1280px] items-center justify-between px-[6.4%] text-nav leading-none tracking-[.18em] sm:pr-[10.8%]">
          <span>Ryan Javier</span>
          <a href="/Ryan-Javier-Resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:opacity-60 transition-opacity">Resume</a>
        </div>
      </header>
      <div className="overflow-x-clip">
        <main inert={caseOpenFlag} className="mx-auto max-w-[1280px] px-[6.4%] pb-24 sm:pr-[9.9%]">
          <section aria-label="Introduction" className="pt-12 sm:pt-[min(9.3vw,119px)]">
            <div className="grid items-start gap-8 sm:grid-cols-[minmax(0,734fr)_minmax(0,317fr)] sm:gap-[min(2.5vw,32px)] sm:pl-[min(1.17vw,15px)]">
              <div className="sm:pt-[min(4.85vw,62px)]">
                <button type="button" onClick={() => setPaused(value => !value)} aria-label={`Pause greeting rotation. ${greetings[greeting][1]}`} aria-pressed={paused} className="grid min-h-11 cursor-pointer text-left text-greeting leading-tight tracking-[.18em]">
                  {greetings.map(([lang, text], i) => <span key={lang} lang={lang} aria-hidden={i !== greeting} className={`col-start-1 row-start-1 self-center transition-opacity duration-500 ease-in-out ${i === greeting ? 'opacity-100' : 'opacity-0'} ${lang === 'ja' ? "font-['Noto_Sans_JP:Regular']" : ''}`}>{text}</span>)}
                </button>
                <h1 className="mt-5 text-hero leading-[1.43] tracking-[.18em]">I’m {isArtist ? 'an' : 'a'} <RoleMenu role={role} onChange={setRole} /> who designs for people across cultures, from first interview to final handoff.</h1>
              </div>
              <div className="group relative aspect-[317/438] w-40 justify-self-center sm:w-full sm:translate-x-[min(2.11vw,27px)]">
                <div className="absolute inset-0 overflow-hidden rounded-full bg-neutral-200 transition-transform duration-300 ease-out motion-safe:group-hover:rotate-[5deg]">
                  <Image src="/assets/04851.png" alt="Portrait of Ryan Javier" className="size-full object-cover" />
                </div>
              </div>
            </div>
            <p className="mt-[min(6.48vw,83px)] pl-[min(1.17vw,15px)] text-place tracking-[.18em] text-[#757575]">San Francisco, CA 37.7749° N, 122.4194° W</p>
          </section>
          {isArtist ? (
            <MondrianGrid />
          ) : (
            <section aria-labelledby="work-heading" className="relative mt-[min(6.7vw,86px)]">
              <h2 id="work-heading" className="relative z-10 mb-[min(3vw,38px)] text-display font-semibold leading-[1.00035] text-[#005eab]">{isGraphic ? 'GRAPHIC DESIGN' : 'PRODUCT DESIGN'}</h2>
              <div className="relative">
              <PassportStamps />
              <div className="relative z-10 grid gap-x-[min(6.64vw,85px)] gap-y-[clamp(36px,5vw,64px)] md:grid-cols-2">
                {(isGraphic ? graphicProjects : projects).map(item => <ProjectCard key={item.title} project={item} cta={isGraphic ? 'See Project' : undefined} open={() => {
                  if (item.title === 'LINGUA') {
                    openCase('lingua')
                    return
                  }
                  if (item.title === 'AUROWORLD') {
                    openCase('auroworld')
                    return
                  }
                  if (item.title === 'AI Resolver') {
                    openCase('airesolver')
                    return
                  }
                  if (item.title === 'COURSE REGISTRATION PORTAL') {
                    openCase('course')
                    return
                  }
                  if (item.title === 'Cho Dai Zhe') {
                    openCase('chodai')
                    return
                  }
                  if (item.title === 'Color, Culture, and Chemistry') {
                    openCase('ceramics')
                    return
                  }
                  if (item.title === 'Work. Home. Escape.') {
                    openCase('whe')
                    return
                  }
                  if (item.title === 'Story Through Numbers') {
                    openCase('info')
                    return
                  }
                  setProject(item)
                  dialog.current?.showModal()
                }} />)}
              </div>
              </div>
            </section>
          )}
        </main>
      </div>
      {caseOpen === 'lingua' && <CaseStudy onClose={closeCase} />}
      {caseOpen === 'auroworld' && <Auroworld onClose={closeCase} />}
      {caseOpen === 'airesolver' && <AIResolver onClose={closeCase} />}
      {caseOpen === 'course' && <CourseRegistration onClose={closeCase} />}
      {caseOpen === 'chodai' && <ChoDaiZhe onClose={closeCase} />}
      {caseOpen === 'ceramics' && <ChineseCeramics onClose={closeCase} />}
      {caseOpen === 'whe' && <WorkHomeEscape onClose={closeCase} />}
      {caseOpen === 'info' && <InfoDesign onClose={closeCase} />}
      <dialog ref={dialog} aria-labelledby="project-title" className="m-auto w-[min(90%,36rem)] rounded-2xl p-7 shadow-xl backdrop:bg-black/55">
        <h2 id="project-title" className="text-dialog font-semibold text-[#005eab]">{project?.title}</h2>
        <p className="mt-3 text-copy">
          {project?.title === 'Brother 1618' ? 'Under construction.' : project?.description}
        </p>
        <form method="dialog" className="mt-4"><button autoFocus className="min-h-11 rounded-full bg-[#005eab] px-5 text-white">Close</button></form>
      </dialog>
    </div>
  )
}
