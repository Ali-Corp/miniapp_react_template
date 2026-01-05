import React, {
  HTMLAttributes,
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
} from 'react'
import { cn } from 'src/lib/utils'
import { useKeyboardHeight } from 'src/utils/hooks/useKeyboardHeight'
import {
  addEventListener,
  MiniAppKeyboardEvents,
  removeEventListener,
} from 'src/utils/hostapp'

export type AvoidKeyboardScrollViewProps = {
  bottom?: number
} & HTMLAttributes<HTMLDivElement>

export const AvoidKeyboardScrollView: React.FC<
  AvoidKeyboardScrollViewProps
> = ({ children, className, bottom }) => {
  const scrollViewRef = useRef<HTMLDivElement>(null)
  const lastScrollTime = useRef(0)
  const isProgrammaticScroll = useRef(false)
  const clearScrollFlagTimeout = useRef<NodeJS.Timeout | null>(null)
  const { keyboardHeight } = useKeyboardHeight()

  const onScroll = useCallback(() => {
    // Skip blur if this scroll was triggered by onFocusIn's scrollIntoView
    if (isProgrammaticScroll.current) {
      return
    }

    const now = Date.now()
    // Throttle: only execute if 300ms has passed since last execution
    if (now - lastScrollTime.current < 300) {
      return
    }
    lastScrollTime.current = now

    // Only blur if keyboard is showing
    if (keyboardHeight > 0) {
      const activeElement = document.activeElement as HTMLElement | null
      if (
        activeElement &&
        (activeElement.tagName === 'INPUT' ||
          activeElement.tagName === 'TEXTAREA')
      ) {
        activeElement.blur()
      }
    }
  }, [keyboardHeight])

  const onFocusIn = useEffectEvent((event: FocusEvent) => {
    const target = event.target as HTMLElement

    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
      // Clear any pending timeout from previous focus to prevent race condition
      if (clearScrollFlagTimeout.current) {
        clearTimeout(clearScrollFlagTimeout.current)
      }

      // Set flag to prevent onScroll from blurring during programmatic scroll
      isProgrammaticScroll.current = true

      setTimeout(() => {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'center' })
        })
      }, 500)

      // Clear flag after smooth scroll animation completes (~1500ms)
      clearScrollFlagTimeout.current = setTimeout(() => {
        isProgrammaticScroll.current = false
        clearScrollFlagTimeout.current = null
      }, 1500)
    }
  })

  const keyboardHideCb = useEffectEvent(() => {
    const activeElement = document.activeElement as HTMLElement | null
    if (
      activeElement &&
      (activeElement.tagName === 'INPUT' ||
        activeElement.tagName === 'TEXTAREA')
    ) {
      activeElement.blur()
    }
  })

  useEffect(() => {
    addEventListener(MiniAppKeyboardEvents.KEYBOARDHIDDEN, keyboardHideCb)

    return () => {
      removeEventListener(MiniAppKeyboardEvents.KEYBOARDHIDDEN, keyboardHideCb)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('focusin', onFocusIn)

    return () => {
      window.removeEventListener('focusin', onFocusIn)
      // Clean up any pending timeout on unmount
      if (clearScrollFlagTimeout.current) {
        clearTimeout(clearScrollFlagTimeout.current)
      }
    }
  }, [])

  return (
    <div
      ref={scrollViewRef}
      onScroll={onScroll}
      className={cn(
        'no-scrollbar flex size-full flex-col overflow-y-scroll',
        className,
      )}
      style={{
        marginBottom: keyboardHeight > 0 ? bottom : 0,
      }}
    >
      {children}
      {keyboardHeight > 0 ? (
        <div
          className="w-full shrink-0"
          style={{ height: keyboardHeight }}
        ></div>
      ) : null}
    </div>
  )
}
