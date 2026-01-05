import { HTMLProps } from 'react'

export type PageType = 'primary' | 'secondary' | 'dashboard'

export interface PageProps extends HTMLProps<HTMLDivElement> {
  type?: PageType
  routeTransition?:
    | 'leftToRight'
    | 'rightToLeft'
    | 'bottomToTop'
    | 'fade'
    | null
}
