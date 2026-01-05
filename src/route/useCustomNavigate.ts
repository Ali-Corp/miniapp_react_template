import { useCallback } from 'react'
import { NavigateOptions, To, useLocation, useNavigate } from 'react-router'

export const useCustomNavigate = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const navigateTo = useCallback(
    (to: To, options?: NavigateOptions): void | Promise<void> => {
      console.log('🚀 ~ useCustomNavigate ~ navigateTo:', to, options)
      return navigate(to, {
        ...(options || {}),
        state: {
          ...(options?.state || location.state),
        },
      })
    },
    [location.state, navigate],
  )

  const navigateAfterPop = useCallback(
    (
      popDelta: number,
      to?: To,
      options?: NavigateOptions & { animate?: boolean },
    ): void | Promise<void> => {
      const pathname =
        location.pathname.split('/').slice(0, -popDelta).join('/') +
        (to ? '/' + to.toString() : '')

      console.log('🚀 ~ useCustomNavigate ~ navigateAfterPop:', pathname)

      return navigate(pathname !== '' ? pathname : '/', {
        ...(options || {}),
        state: {
          animate: options?.animate == undefined ? true : options.animate,
          ...(options?.state || location.state),
        },
      })
    },
    [location.pathname, location.state, navigate],
  )

  const pop = useCallback(
    (delta: number, options?: NavigateOptions) => {
      const pathname =
        delta == 0
          ? location.pathname
          : location.pathname.split('/').slice(0, -delta).join('/')

      console.log(
        '🚀 ~ useCustomNavigate ~ pop:',
        pathname !== '' ? pathname : '/',
        options,
      )

      return navigate(pathname !== '' ? pathname : '/', {
        ...(options || {}),
        state: {
          ...(options?.state || location.state),
        },
      })
    },
    [location.pathname, location.state, navigate],
  )

  return { pop, navigate: navigateTo, navigateAfterPop }
}
