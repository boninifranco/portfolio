import { useEffect, useState } from 'react'
import { links, otherProjects, projects, stack, t, type Lang } from './content'
import { icons } from './icons'

function initialLang(): Lang {
  const param = new URLSearchParams(window.location.search).get('lang')
  if (param === 'es' || param === 'en') return param
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

const PATTERN = [0, 1, 0, 2, 0, 1, 0, 0, 1, 0]
const PIXELS = Array.from({ length: 100 }, (_, i) => PATTERN[i % PATTERN.length])
const PIXEL_CLASS = ['bg-stone', 'bg-muted', 'bg-accent']

function PixelDivider() {
  return (
    <div className="max-w-content mx-auto px-6 sm:px-8 py-6 flex gap-[3px] overflow-hidden" aria-hidden="true">
      {PIXELS.map((v, i) => (
        <span key={i} className={`w-1 h-1 shrink-0 ${PIXEL_CLASS[v]}`} />
      ))}
    </div>
  )
}

function StackIcon({ name }: { name: string }) {
  const icon = icons[name]
  if (!icon) return null
  // Íconos muy oscuros se pintan con el color del texto para que se vean sobre el fondo crema.
  const dark = ['000000', '181717', '1C2024', '003B57'].includes(icon.hex.toUpperCase())
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7" role="img" aria-hidden="true">
      <path d={icon.path} fill={dark ? '#2A2A2A' : `#${icon.hex}`} />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('lang', lang)
      window.history.replaceState(null, '', url)
    } catch {}
  }, [lang])

  const L = <T extends Record<Lang, unknown>>(o: T) => o[lang] as T[Lang]

  return (
    <>
      <header className="sticky top-0 z-10 bg-cream/95 backdrop-blur border-b-[1.5px] border-stone">
        <nav className="max-w-content mx-auto px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
          <a href="#top" className="font-mono text-[13px] font-medium tracking-wide text-ink">
            fb<span className="text-accent">.</span>dev
          </a>
          <div className="flex items-center gap-5">
            <ul className="hidden sm:flex gap-5 text-[13px] text-muted">
              {(['projects', 'stack', 'about', 'contact'] as const).map((k) => (
                <li key={k}>
                  <a className="hover:text-ink" href={`#${k}`}>{L(t.nav[k])}</a>
                </li>
              ))}
            </ul>
            <div className="flex border-[1.5px] border-ink font-mono text-[11px]" role="group" aria-label="Language / Idioma">
              {(['es', 'en'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`px-2 py-1 uppercase ${lang === l ? 'bg-ink text-cream' : 'text-ink hover:bg-hover'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="max-w-content mx-auto px-6 sm:px-8 pt-14 pb-6 grid sm:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <p className="font-mono text-[11px] text-muted uppercase tracking-[.14em] mb-4">{L(t.hero.kicker)}</p>
            <h1 className="text-[clamp(2.6rem,8vw,4rem)] font-bold leading-[1.02] tracking-tight mb-5">
              Franco<br /><span className="text-accent">Bonini</span>
            </h1>
            <p className="text-[16px] leading-relaxed text-muted max-w-[480px] mb-3">{L(t.hero.pitch)}</p>
            <p className="font-mono text-[12px] text-muted mb-8">{L(t.hero.location)}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-accent">{L(t.hero.cta)}</a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn">LinkedIn</a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub</a>
              <a href={`mailto:${links.email}`} className="btn">Email</a>
            </div>
          </div>
          {/* FOTO */}
          <div
            className="hidden sm:flex w-44 h-44 rounded-2xl border-[1.5px] border-ink bg-stone shadow-[6px_6px_0_0_#2A2A2A] items-center justify-center"
            aria-hidden="true"
          >
            <img src="./img/foto.jpeg" alt="Franco Bonini" className="w-full h-full object-cover rounded-2xl border-[1.5px]" />
          </div>
        </section>

        <PixelDivider />

        {/* PROYECTOS */}
        <section id="projects" className="max-w-content mx-auto px-6 sm:px-8 py-6 scroll-mt-20">
          <h2 className="section-label">{L(t.sections.projects)}</h2>
          <div className="flex flex-col gap-10">
            {projects.map((p) => (
              <article key={p.id} className="card overflow-hidden">
                <div className="border-b-[1.5px] border-ink bg-ink/5">
                  <img src={p.image} alt={L(p.imageAlt)} loading="lazy" className="w-full aspect-[2/1] object-cover object-top" />
                </div>
                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <h3 className="text-2xl font-bold tracking-tight">{p.name}</h3>
                    <span className="font-mono text-[10.5px] px-2 py-1 bg-accent text-cream tracking-wide">{L(p.badge)}</span>
                  </div>
                  <p className="text-[15px] leading-relaxed mb-4">{L(p.summary)}</p>
                  <ul className="flex flex-col gap-2 mb-5">
                    {L(p.bullets).map((b) => (
                      <li key={b} className="text-[14px] text-muted leading-relaxed flex gap-2">
                        <span className="text-accent font-mono shrink-0">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-[6px] mb-5">
                    {p.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    {p.link && (
                      <a href={p.link.href} target="_blank" rel="noopener noreferrer" className="btn">
                        {L(p.link.label)} ↗
                      </a>
                    )}
                    {p.note && <span className="font-mono text-[11px] text-muted">{L(p.note)}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="section-label mt-12">{L(t.sections.other)}</h3>
          <ul className="border-[1.5px] border-stone divide-y divide-stone">
            {otherProjects.map((o) => (
              <li key={o.name} className="px-5 py-4 grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-4">
                <span className="font-mono text-[13px] font-medium">{o.name}</span>
                <span className="text-[14px] text-muted leading-relaxed">{o[lang]}</span>
              </li>
            ))}
          </ul>
        </section>

        <PixelDivider />

        {/* STACK */}
        <section id="stack" className="max-w-content mx-auto px-6 sm:px-8 py-6 scroll-mt-20">
          <h2 className="section-label">{L(t.sections.stack)}</h2>
          <div className="flex flex-col gap-6">
            {stack.map((g) => (
              <div key={g.group.en}>
                <p className="font-mono text-[11px] text-muted uppercase tracking-[.12em] mb-2">{L(g.group)}</p>
                <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-[1.5px] bg-stone border-[1.5px] border-stone">
                  {g.items.map((name) => (
                    <div key={name} className="bg-cream hover:bg-paper flex flex-col items-center justify-center gap-2 px-2 py-4">
                      <StackIcon name={name} />
                      <span className="font-mono text-[10.5px] text-muted text-center leading-tight">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <PixelDivider />

        {/* TRAYECTORIA */}
        <section id="about" className="max-w-content mx-auto px-6 sm:px-8 py-6 scroll-mt-20">
          <h2 className="section-label">{L(t.sections.about)}</h2>
          <ol className="border-t border-stone divide-y divide-stone">
            {t.about.map((a) => (
              <li key={a.role.en} className="py-5 grid grid-cols-[1fr_auto] gap-x-6">
                <div>
                  <p className="text-[15px] font-bold">{L(a.role)}</p>
                  <p className="text-[13px] text-muted mb-2">{L(a.place)}</p>
                  <p className="text-[14px] text-muted leading-relaxed">{L(a.text)}</p>
                </div>
                <span className="font-mono text-[11px] text-muted text-right pt-1 whitespace-nowrap">{L(a.period)}</span>
              </li>
            ))}
          </ol>
          <p className="text-[14px] text-muted mt-4">
            {lang === 'es' ? 'Inglés C1 (lectura y comprensión auditiva) · ' : 'English C1 (reading and listening) · '}
            <a href={links.efset} target="_blank" rel="noopener noreferrer" className="underline decoration-stone underline-offset-4 hover:text-ink">
              {lang === 'es' ? 'ver certificado EF SET' : 'see EF SET certificate'}
            </a>
          </p>
        </section>

        <PixelDivider />

        {/* CONTACTO */}
        <section id="contact" className="max-w-content mx-auto px-6 sm:px-8 pt-6 pb-16 scroll-mt-20">
          <h2 className="section-label">{L(t.sections.contact)}</h2>
          <div className="card p-6 sm:p-8">
            <p className="text-3xl font-bold tracking-tight mb-2">{L(t.contact.title)}</p>
            <p className="text-[15px] text-muted mb-6 max-w-[520px]">{L(t.contact.text)}</p>
            <a href={`mailto:${links.email}`} className="font-mono text-[15px] sm:text-[17px] text-accent underline underline-offset-4 break-all">
              {links.email}
            </a>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="btn">LinkedIn ↗</a>
              <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-[1.5px] border-stone">
        <div className="max-w-content mx-auto px-6 sm:px-8 py-6 flex flex-wrap justify-between gap-2 font-mono text-[11px] text-muted">
          <span>Franco Bonini · {new Date().getFullYear()}</span>
          <span>{L(t.footer)}</span>
        </div>
      </footer>
    </>
  )
}
