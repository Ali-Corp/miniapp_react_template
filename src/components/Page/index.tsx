import React, {
  HTMLProps,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, useOutlet } from 'react-router'
import { cn } from 'src/lib/utils'
import { ROUTE_PATH } from 'src/route/routePath'
import { useCustomNavigate } from 'src/route/useCustomNavigate'
import {
  addEventListener,
  HostAppEvents,
  MiniAppEvents,
  removeEventListener,
} from 'src/utils/hostapp'
import { useNotificationStore } from 'src/zustand/notificationStore'
import { NavBackButton } from './NavBackButton'
import { PageProps, PageType } from './types'

export type PageHeaderProps = HTMLProps<HTMLDivElement> & {
  title?: string
  type?: PageType
  onRequestClose?: (() => void) | null
  hideBackButton?: boolean
  rightComponent?: React.ReactNode
}

export const PageHeader = ({
  className,
  title,
  onRequestClose,
  hideBackButton = false,
  rightComponent,
  children,
}: PageHeaderProps) => {
  const { navigate } = useCustomNavigate()
  const location = useLocation()
  const href = useRef(location.pathname)
  const hideLoading = useNotificationStore((state) => state.hideLoading)

  const isFirstPage = useMemo(() => {
    return location.pathname === ROUTE_PATH.home
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onRequestCloseCb = useCallback(() => {
    if (href.current === location.pathname) {
      console.log('onRequestCloseCb', location.pathname, href.current)
      hideLoading()
      onRequestClose?.()
    }
  }, [hideLoading, location.pathname, onRequestClose])

  const receiveJsonInfo = useCallback(
    (event) => {
      if (href.current === location.pathname) {
        console.log('receiveJsonInfo', event)
        const message = event.detail.message
        const action = JSON.parse(message)
        console.log('receiveJsonInfo', message, action)

        if (action.action === 'requestGoHome') {
          navigate(ROUTE_PATH.home)
        }
      }
    },
    [location.pathname, navigate],
  )

  useEffect(() => {
    addEventListener(HostAppEvents.RECEIVE_JSON_INFO, receiveJsonInfo)

    return () => {
      removeEventListener(HostAppEvents.RECEIVE_JSON_INFO, receiveJsonInfo)
    }
  }, [receiveJsonInfo])

  useEffect(() => {
    window.addEventListener(MiniAppEvents.REQUEST_GO_BACK, onRequestCloseCb)

    return () => {
      window.removeEventListener(
        MiniAppEvents.REQUEST_GO_BACK,
        onRequestCloseCb,
      )
    }
  }, [onRequestCloseCb])

  return (
    <div
      data-testid={`page-header-${href.current}`}
      className="flex h-fit w-full shrink-0 select-none flex-col"
    >
      <div
        className={cn(
          'relative flex h-fit w-full flex-row items-center justify-start gap-3',
          className,
        )}
      >
        <div
          className={
            'mt-safe relative flex h-fit min-h-12 w-full flex-row items-center justify-stretch px-2'
          }
        >
          {children ? (
            <>
              <div className="relative h-fit w-full">{children}</div>

              {onRequestClose != undefined && !hideBackButton ? (
                <NavBackButton
                  className="absolute left-2 top-0"
                  isBack={true}
                  onRequestClose={onRequestCloseCb}
                  tintColor="text-[#728AB8]"
                />
              ) : (
                <div className="absolute left-2 top-0 w-1"></div>
              )}
            </>
          ) : (
            <>
              {onRequestClose != undefined && !hideBackButton ? (
                <NavBackButton
                  isBack={true}
                  onRequestClose={onRequestCloseCb}
                  tintColor="text-[#728AB8]"
                />
              ) : (
                <div className="shrink-0"></div>
              )}
              <p
                data-testid={`page-header-title-${href.current}`}
                className={cn(
                  'translate-y-[2px] text-center font-sans text-base font-bold',
                  title && title.length <= 22 ? 'w-full' : 'w-fit',
                  onRequestClose != undefined && !hideBackButton
                    ? null
                    : 'px-4',
                )}
              >
                {title}
              </p>
              {rightComponent ? (
                <div className="size-11 shrink-0">{rightComponent}</div>
              ) : !isFirstPage ? (
                <div className="w-11 shrink-0"></div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export type PageContentProps = HTMLProps<HTMLDivElement> & {
  type?: PageType
}

export const PageContent = ({ className, children }: PageContentProps) => {
  return (
    <div
      className={cn(
        'pointer-events-auto relative flex size-full flex-col overflow-hidden',
        className,
      )}
    >
      {children}
    </div>
  )
}

const AnimatedOutlet = () => {
  const o = useOutlet()
  return <AnimatePresence mode="wait">{o}</AnimatePresence>
}

const animationDuration = 0.3

const Page = ({ className, children, routeTransition }: PageProps) => {
  const { initial, animate, exit } = useMemo(() => {
    if (routeTransition) {
      switch (routeTransition) {
        case 'leftToRight':
          return {
            initial: { opacity: 0, left: '-100%' },
            animate: {
              opacity: 1,
              left: 0,
              transition: {
                duration: animationDuration,
              },
            },
            exit: {
              opacity: 0,
              left: '-100%',
              transition: {
                duration: animationDuration,
              },
            },
          }
        case 'rightToLeft':
          return {
            initial: { opacity: 0, left: '100%', top: 0 },
            animate: {
              opacity: 1,
              left: 0,
              top: 0,
              transition: {
                duration: animationDuration,
              },
            },
            exit: {
              opacity: 0,
              left: '100%',
              top: 0,
              transition: {
                duration: animationDuration,
              },
            },
          }
        case 'bottomToTop':
          return {
            initial: { opacity: 0, left: 0, top: '100%' },
            animate: {
              opacity: 1,
              left: 0,
              top: 0,
              transition: {
                duration: animationDuration,
              },
            },
            exit: {
              opacity: 0,
              left: 0,
              top: '100%',
              transition: {
                duration: animationDuration,
              },
            },
          }
        default:
          return {
            initial: { left: 0, top: 0, opacity: 0 },
            animate: {
              left: 0,
              top: 0,
              opacity: 1,
              dur: 300,
              transition: {
                duration: animationDuration,
              },
            },
            exit: {
              opacity: 0,
              left: 0,
              top: 0,
              dur: 300,
              transition: {
                duration: animationDuration,
              },
            },
          }
      }
    }

    return {}
  }, [routeTransition])

  return (
    <motion.div
      className="absolute inset-0 h-screen w-screen overflow-hidden bg-white"
      initial={initial}
      animate={animate}
      exit={exit}
    >
      <div className="relative h-full w-full">
        <div className={cn('relative flex h-full w-full flex-col', className)}>
          {children}
          <AnimatedOutlet />
        </div>
      </div>
    </motion.div>
  )
}

export default Page
