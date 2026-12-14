import { useId, useState } from 'react'

type Box = readonly [x: number, y: number, width: number, height: number]
type Artwork = {
  title: string
  year: number
  medium: string
  image: string
  opening: Box
  source: Box
  large?: boolean
  crop?: 'graphite' | 'rotated'
}

const pencil = 'Colored Pencil on sketch paper'
const graphite = 'Graphite on sketch paper'
const watercolor = 'Water color on sketch paper'
const assets = '/assets'

const art: Artwork[] = [
  { title: 'GONE FISHIN’', year: 2021, medium: pencil, image: '2b31b.png', opening: [25, 25, 739, 475.5], source: [14, 8, 769, 510], large: true },
  { title: 'Pumpkin Head', year: 2020, medium: pencil, image: 'c32bf.png', opening: [789, 25, 313.5, 475.5], source: [776, 9, 336, 510] },
  { title: 'FLY', year: 2021, medium: pencil, image: 'a6383.png', opening: [25, 525.5, 383, 234.75], source: [14, 519, 408, 273] },
  { title: 'DAD’S BOOTS', year: 2020, medium: graphite, image: '6eacc.png', opening: [25, 785.25, 383, 234.75], source: [14, 774, 408, 266] },
  { title: '6 FEET APART', year: 2020, medium: graphite, image: '58473.png', opening: [433, 525.5, 669.5, 494.5], source: [422, 519, 692, 510], large: true, crop: 'graphite' },
  { title: 'COLD ROSE', year: 2020, medium: watercolor, image: '180df.png', opening: [25, 1045, 316, 483], source: [14, 1029, 341, 508], crop: 'rotated' },
  { title: 'STILL LIFE', year: 2020, medium: 'Watercolor on sketch paper', image: 'c3a2f.png', opening: [366, 1045, 736.5, 483], source: [351, 1029, 761, 508], large: true },
  { title: 'CALIFORNIA COAST', year: 2021, medium: pencil, image: '0f216.png', opening: [25, 1553, 524, 334], source: [14, 1537, 556, 360] },
  { title: 'THE SEATTLEITE', year: 2021, medium: watercolor, image: 'a50d4.png', opening: [574, 1553, 528.5, 334], source: [560, 1537, 552, 359] },
]

function percent(value: number, total: number) {
  return `${value / total * 100}%`
}

function ArtTile({ item }: { item: Artwork }) {
  const [hovered, setHovered] = useState(false)
  const [override, setOverride] = useState<boolean | null>(null)
  const [missing, setMissing] = useState(false)
  const detailsId = useId()
  const open = override ?? hovered
  const [x, y, w, h] = item.opening
  const [sx, sy, sw, sh] = item.source

  return (
    <button
      type="button"
      aria-label={item.title}
      aria-pressed={open}
      aria-describedby={open ? detailsId : undefined}
      data-open={open}
      className="art-tile group absolute cursor-pointer overflow-hidden"
      style={{ top: percent(y, 1912), left: percent(x, 1127.5), width: percent(w, 1127.5), height: percent(h, 1912) }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') {
          setHovered(false)
          setOverride((current) => current === false ? null : current)
        }
      }}
      onBlur={() => setOverride(null)}
      onClick={(event) => setOverride(open ? (hovered ? false : null) : event.detail === 0 || !hovered ? true : null)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOverride(hovered ? false : null)
      }}
    >
      <span className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {missing ? (
          <span className="grid size-full place-items-center bg-neutral-200 p-1 text-center text-sm">{item.title}</span>
        ) : (
          <span className="absolute block" style={{ top: percent(sy - y, h), left: percent(sx - x, w), width: percent(sw, w), height: percent(sh, h) }}>
            <img
              src={`${assets}/${item.image}`}
              alt=""
              draggable={false}
              onError={() => setMissing(true)}
              className={`absolute max-w-none ${item.crop ? `art-image-${item.crop}` : 'inset-0 size-full object-cover'}`}
            />
          </span>
        )}
      </span>
      <span
        className={`art-overlay absolute inset-0 z-[1] flex items-end justify-end bg-black/55 p-[clamp(0.55rem,4%,1.15rem)] text-right font-medium leading-[1.00035] tracking-[.18em] text-white transition-opacity duration-150 ease-out ${open ? 'opacity-100' : 'opacity-0 md:group-focus-visible:opacity-100'}`}
        aria-hidden="true"
      >
        <span className={`art-overlay-copy ${item.large ? 'art-overlay-copy-large' : ''}`}>
          <span className="art-overlay-title block">{item.title}</span>
          <span className="art-overlay-meta mt-[0.55em] block">{item.year}</span>
          <span className="art-overlay-meta mt-[0.35em] block font-normal tracking-[.12em]">{item.medium}</span>
        </span>
      </span>
      <span id={detailsId} className="sr-only">{item.year}. {item.medium}.</span>
    </button>
  )
}

export default function MondrianGrid() {
  const [frameMissing, setFrameMissing] = useState(false)

  return (
    <section className="art-section relative mt-[min(6.7vw,86px)]" aria-labelledby="art-heading">
      <h2 id="art-heading" className="art-heading relative z-10 mb-[min(3vw,38px)] text-display font-semibold leading-[1.00035] text-[#005eab]">ART</h2>
      <div className="art-grid relative isolate bg-[#005eab]">
        {art.map((item) => <ArtTile key={item.image} item={item} />)}
        {!frameMissing && (
          <img
            alt=""
            src={`${assets}/cc1ff.svg`}
            className="pointer-events-none absolute inset-0 z-10 block h-auto w-full"
            onError={() => setFrameMissing(true)}
          />
        )}
      </div>
    </section>
  )
}
