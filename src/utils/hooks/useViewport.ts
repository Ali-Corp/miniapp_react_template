import { useEffect, useRef, useState } from 'react'

/**
 * Custom hook to track viewport width and height reliably across different environments,
 * especially Android WebView where `window.innerWidth`/`window.innerHeight` may not be accurate.
 *
 * Uses a fallback chain for both dimensions:
 * - Width: window.visualViewport.width -> document.documentElement.clientWidth -> window.innerWidth
 * - Height: window.visualViewport.height -> document.documentElement.clientHeight -> window.innerHeight
 *
 * Also tracks resize events and uses ResizeObserver for precise measurements.
 *
 * @returns Object containing viewportWidth (number), viewportHeight (number), and containerRef (React ref to attach to container element)
 */
export function useViewport() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [viewportWidth, setViewportWidth] = useState(
    () =>
      window.visualViewport?.width ??
      document.documentElement.clientWidth ??
      window.innerWidth,
  )
  const [viewportHeight, setViewportHeight] = useState(
    () =>
      window.visualViewport?.height ??
      document.documentElement.clientHeight ??
      window.innerHeight,
  )

  useEffect(() => {
    const updateSize = () => {
      const width =
        window.visualViewport?.width ??
        document.documentElement.clientWidth ??
        window.innerWidth
      const height =
        window.visualViewport?.height ??
        document.documentElement.clientHeight ??
        window.innerHeight

      setViewportWidth(width)
      setViewportHeight(height)
    }

    // Update on mount
    updateSize()

    // Listen to resize events
    window.addEventListener('resize', updateSize)
    window.visualViewport?.addEventListener('resize', updateSize)

    // Optional: Use ResizeObserver for more precise container measurements
    const resizeObserver = containerRef.current
      ? new ResizeObserver(() => {
          updateSize()
        })
      : null

    if (containerRef.current && resizeObserver) {
      resizeObserver.observe(containerRef.current)
    }

    return () => {
      window.removeEventListener('resize', updateSize)
      window.visualViewport?.removeEventListener('resize', updateSize)
      resizeObserver?.disconnect()
    }
  }, [])

  return { viewportWidth, viewportHeight, containerRef }
}
