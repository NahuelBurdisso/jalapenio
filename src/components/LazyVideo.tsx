import { useEffect, useRef, useState } from 'react'

/**
 * Autoplay-on-visible video. No `autoplay` attribute (which forces eager
 * download even with preload="none"); instead nothing loads until the element
 * nears the viewport, then we attach the poster, load + play, and pause when
 * offscreen. The `poster` is also withheld until then — a poster attribute is
 * fetched eagerly by the browser, so binding it upfront would pull ~all the
 * below-fold poster bytes into the initial load and starve the LCP on mobile.
 */
export function LazyVideo({
  src,
  poster,
  className,
  playOnHover = false,
  'aria-label': ariaLabel,
  'aria-hidden': ariaHidden,
}: {
  src: string
  poster?: string
  className?: string
  /** With a mouse: stay on the poster and play only while hovered. Touch keeps autoplay-on-visible. */
  playOnHover?: boolean
  'aria-label'?: string
  'aria-hidden'?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [activated, setActivated] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const hoverOnly = playOnHover && window.matchMedia('(hover: hover)').matches
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActivated(true)
            if (hoverOnly) continue
            v.preload = 'auto'
            void v.play().catch(() => {})
          } else {
            v.pause()
          }
        }
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(v)
    const enter = () => {
      v.preload = 'auto'
      void v.play().catch(() => {})
    }
    const leave = () => v.pause()
    if (hoverOnly) {
      v.addEventListener('mouseenter', enter)
      v.addEventListener('mouseleave', leave)
    }
    return () => {
      io.disconnect()
      v.removeEventListener('mouseenter', enter)
      v.removeEventListener('mouseleave', leave)
    }
  }, [playOnHover])
  return (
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
  )
}
