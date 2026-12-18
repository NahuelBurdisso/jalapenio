import { useEffect, useRef, useState } from 'react'
import { Reveal } from '@/components/Reveal'
import { Star } from '@/components/Star'
import { Marquee } from '@/components/Marquee'
import { LazyVideo } from '@/components/LazyVideo'
import { PROJECTS, type Project } from '@/data/projects'
import { cn } from '@/lib/cn'

// literal classes so Tailwind's scanner keeps them
const ACCENT: Record<string, { text: string; chip: string; bar: string }> = {
  acid: { text: 'text-acid', chip: 'bg-acid text-paper', bar: 'bg-acid' },
  amber: { text: 'text-amber', chip: 'bg-amber text-paper', bar: 'bg-amber' },
  ember: { text: 'text-ember', chip: 'bg-ember text-paper', bar: 'bg-ember' },
}

type Media =
  | { kind: 'img'; src: string; alt: string; shape?: 'tall' | 'story' }
  | { kind: 'video'; src: string; poster?: string; alt: string }

/**
 * Phone gallery: a mosaic (first piece 2×2, the rest small) instead of a tall
 * stack. Tapping a piece lifts it over the mosaic at its real proportions —
 * not fullscreen — and, for reels, plays it. Tap again or outside to close.
 */
function MobileMosaic({ media }: { media: Media[] }) {
  const [open, setOpen] = useState<string | null>(null)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: PointerEvent) => {
      if (root.current?.contains(e.target as Node)) return
      document.dispatchEvent(
        new CustomEvent('lazyvideo:play', { detail: null }),
      )
      setOpen(null)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  return (
    <div ref={root} className="relative grid grid-cols-3 gap-2 sm:hidden">
      {media.map((m, i) => {
        const isOpen = open === m.src
        const vertical = m.kind === 'video' || m.shape === 'story'
        return (
          <div
            key={m.src}
            className={cn(
              i === 0
                ? 'col-span-2 row-span-2 aspect-square'
                : media.length % 3 === 2 && i === media.length - 1
                  ? 'col-span-2 aspect-[2.09/1]'
                  : 'aspect-square',
            )}
          >
            <figure
              className={cn(
                'ring-paper/15 bg-char overflow-hidden rounded-lg p-1 ring-1',
                isOpen
                  ? cn(
                      'mosaic-pop absolute left-1/2 z-40 -translate-x-1/2 shadow-[0_36px_70px_-18px_rgba(0,0,0,0.85)]',
                      vertical
                        ? 'bottom-0 w-[66%]'
                        : m.shape === 'tall'
                          ? 'bottom-0 w-[86%]'
                          : 'top-1/2 w-full -translate-y-1/2',
                    )
                  : 'relative h-full w-full',
              )}
            >
              {m.kind === 'img' ? (
                <button
                  type="button"
                  aria-label={isOpen ? 'Achicar imagen' : 'Agrandar imagen'}
                  aria-expanded={isOpen}
                  onClick={() => {
                    document.dispatchEvent(
                      new CustomEvent('lazyvideo:play', { detail: null }),
                    )
                    setOpen(isOpen ? null : m.src)
                  }}
                  className="block h-full w-full"
                >
                  <img
                    src={m.src}
                    alt={m.alt}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'w-full rounded-[5px]',
                      isOpen ? 'h-auto' : 'h-full object-cover',
                    )}
                  />
                </button>
              ) : (
                <LazyVideo
                  src={m.src}
                  poster={m.poster}
                  playOnHover
                  onPlayingChange={(playing) =>
                    setOpen((o) => (playing ? m.src : o === m.src ? null : o))
                  }
                  aria-label={m.alt}
                  className={cn(
                    'block w-full rounded-[5px]',
                    isOpen ? 'aspect-[9/16] h-auto' : 'h-full object-cover',
                  )}
                />
              )}
            </figure>
          </div>
        )
      })}
    </div>
  )
}

function Card({ p, i }: { p: Project; i: number }) {
  const a = ACCENT[p.accent] ?? ACCENT.ember
  const media: Media[] = [
    ...p.images.map((m) => ({ kind: 'img' as const, ...m })),
    ...(p.videos ?? []).map((m) => ({ kind: 'video' as const, ...m })),
  ]
  return (
    <Reveal delay={0.05 * i}>
      <article className="group border-paper/10 bg-ink relative z-0 rounded-xl border p-7 hover:z-30 sm:p-10">
        <div className={cn('absolute inset-x-0 top-0 h-1', a.bar)} />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:max-w-md">
            <div className="flex items-center gap-4">
              <span className="display text-paper text-3xl">{p.index}</span>
              <span
                className={cn(
                  'rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase',
                  a.chip,
                )}
              >
                {p.kind}
              </span>
            </div>
            <h3 className="text-paper mt-3 font-sans text-4xl font-bold tracking-[0.04em] uppercase sm:text-5xl">
              {p.client}
            </h3>
            <p className="text-paper/80 mt-5 text-sm leading-relaxed">
              {p.description}
            </p>
            <p className="mt-4 text-sm">
              <span className={cn('font-bold uppercase', a.text)}>
                Objetivo ·{' '}
              </span>
              <span className="text-paper/75">{p.objective}</span>
            </p>
            {p.results && p.results.length > 0 && (
              <dl className="border-paper/15 mt-6 grid grid-cols-2 gap-x-6 gap-y-5 border-t pt-5 sm:grid-cols-3">
                {p.results.map((r) => (
                  <div key={r.label} className="flex flex-col">
                    <dt className="text-paper/70 mt-1.5 text-xs leading-snug">
                      {r.label}
                    </dt>
                    <dd className="display text-paper order-first text-2xl leading-none sm:text-3xl">
                      {r.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {media.length > 0 && <MobileMosaic media={media} />}
          {media.length > 0 && (
            <div className="mt-8 hidden flex-1 flex-wrap items-center justify-center gap-3 sm:flex lg:mt-0 lg:max-w-[30rem]">
              {media.map((m) => (
                <div key={m.src} className="relative h-36 w-36 shrink-0">
                  <figure
                    className={cn(
                      'group/fig ring-paper/15 bg-char absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg p-1 shadow-[0_12px_24px_-10px_rgba(0,0,0,0.7)] ring-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-50 hover:shadow-[0_36px_70px_-18px_rgba(0,0,0,0.85)]',
                      m.kind === 'video' ||
                        (m.kind === 'img' && m.shape === 'story')
                        ? 'hover:h-[22rem] hover:w-[12.375rem]'
                        : m.shape === 'tall'
                          ? 'hover:h-[21rem] hover:w-[17rem]'
                          : 'hover:h-[14rem] hover:w-[22rem]',
                    )}
                  >
                    {m.kind === 'img' ? (
                      <img
                        src={m.src}
                        alt={m.alt}
                        loading="lazy"
                        decoding="async"
                        width={1600}
                        height={900}
                        className="h-full w-full rounded-[5px] object-cover group-hover/fig:object-contain"
                      />
                    ) : (
                      <LazyVideo
                        src={m.src}
                        poster={m.poster}
                        playOnHover
                        aria-label={m.alt}
                        className="h-full w-full rounded-[5px] object-cover"
                      />
                    )}
                  </figure>
                </div>
              ))}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section
      id="proyectos"
      className="bg-chili relative z-[2] overflow-clip px-6 pt-24 pb-6 sm:px-10 lg:pt-36 lg:pb-8"
    >
      <span
        aria-hidden
        className="section-num stroke-text text-paper/15 pointer-events-none absolute top-6 right-3 z-0 text-[26vw] lg:text-[15rem]"
      >
        03.
      </span>

      <div className="relative z-10 mx-auto max-w-7xl">
        <Reveal>
          <p className="text-paper text-[11px] font-bold tracking-[0.3em] uppercase">
            Casos
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="display text-paper relative w-fit text-[10.8vw] leading-none sm:text-7xl lg:text-[6.6rem]">
            Proyectos
            <Star className="-top-11 right-0 w-11 rotate-12 sm:-top-9 sm:-right-16 sm:w-16" />
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-col gap-8">
          {PROJECTS.map((p, i) => (
            <Card key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>

      {/* full-bleed tape, same treatment as the hero one */}
      <div className="relative z-10 -mx-10 mt-16 sm:-mx-16">
        <div className="bg-ink/55 -rotate-1 py-2.5 backdrop-blur-sm">
          <Marquee
            reverse
            text="branding · contenido · meta ads · campañas"
            className="font-display text-paper text-sm tracking-wide uppercase sm:text-base"
          />
        </div>
      </div>
    </section>
  )
}
