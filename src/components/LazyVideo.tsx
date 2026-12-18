import { useEffect, useRef, useState } from 'react'

/**
 * Lazy video. No `autoplay` attribute (which forces eager download even with
 * preload="none"); nothing loads until the element nears the viewport. The
 * `poster` is also withheld until then — a poster attribute is fetched eagerly
 * by the browser, so binding it upfront would pull ~all the below-fold poster
 * bytes into the initial load and starve the LCP on mobile.
 *
 * Default: autoplay while visible, pause offscreen.
 * `playOnHover`: stay on the poster. With a mouse it plays while hovered; on
 * touch it plays on tap, one video at a time. Autoplaying a row of reels at
 * once made phones download and decode several videos together, so the
 * section loaded slowly and scrolled badly.
 */
const STOP_OTHERS = 'lazyvideo:play'

export function LazyVideo({
  src,
  poster,
  className,
  playOnHover = false,
  onPlayingChange,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
}: {
  src: string
  poster?: string
  className?: string
  /** Stay on the poster; play on hover (mouse) or on tap (touch). */
  playOnHover?: boolean
  /** Called when the video starts or stops playing. */
  onPlayingChange?: (playing: boolean) => void
  'aria-label'?: string
  'aria-hidden'?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [activated, setActivated] = useState(false)
  const [tapMode, setTapMode] = useState(false)
  const [playing, setPlaying] = useState(false)
  const onChange = useRef(onPlayingChange)
  useEffect(() => {
    onChange.current = onPlayingChange
  })

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const canHover = window.matchMedia('(hover: hover)').matches
    const hoverOnly = playOnHover && canHover
    const tapOnly = playOnHover && !canHover
    setTapMode(tapOnly)

    const start = () => {
      v.preload = 'auto'
      void v.play().catch(() => {})
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActivated(true)
            if (!playOnHover) start()
          } else {
            v.pause()
          }
        }
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(v)

    const leave = () => v.pause()
    const toggle = () => {
      if (v.paused) {
        document.dispatchEvent(new CustomEvent(STOP_OTHERS, { detail: v }))
        start()
      } else {
        v.pause()
      }
    }
    const stopIfOther = (e: Event) => {
      if ((e as CustomEvent).detail !== v) v.pause()
    }
    const onPlay = () => {
      setPlaying(true)
      onChange.current?.(true)
    }
    const onPause = () => {
      setPlaying(false)
      onChange.current?.(false)
    }

    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)
    if (hoverOnly) {
      v.addEventListener('mouseenter', start)
      v.addEventListener('mouseleave', leave)
    }
    if (tapOnly) {
      v.addEventListener('click', toggle)
      document.addEventListener(STOP_OTHERS, stopIfOther)
    }
    return () => {
      io.disconnect()
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('mouseenter', start)
      v.removeEventListener('mouseleave', leave)
      v.removeEventListener('click', toggle)
      document.removeEventListener(STOP_OTHERS, stopIfOther)
    }
  }, [playOnHover])

  return (
    <>
      <video
        ref={ref}
        src={src}
        poster={activated ? poster : undefined}
        loop
        muted
        playsInline
        preload="none"
        aria-label={ariaLabel}
        aria-hidden={ariaHidden}
        className={className}
      />
      {tapMode && !playing && (
        <span
          aria-hidden
          className="bg-ink/70 pointer-events-none absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full"
        >
          <svg viewBox="0 0 10 10" className="fill-paper ml-0.5 h-2.5 w-2.5">
            <path d="M1 0l8 5-8 5z" />
          </svg>
        </span>
      )}
    </>
  )
}
