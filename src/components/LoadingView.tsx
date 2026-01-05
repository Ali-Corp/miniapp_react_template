import React from 'react'
import { cn } from 'src/lib/utils'

interface LoadingViewProps {
  className?: string
  size: 'small' | 'large'
}

const LoadingView: React.FC<LoadingViewProps> = ({ className, size }) => {
  const sizeClasses =
    size === 'large' ? 'h-12 w-12 border-4' : 'h-6 w-6 border-2'

  return (
    <div
      className={cn(
        'inline-block animate-spin rounded-full border-primary border-t-transparent',
        sizeClasses,
        className,
      )}
    />
  )
}

export default LoadingView
