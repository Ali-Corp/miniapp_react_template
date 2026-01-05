import { HTMLProps } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeftIcon, X } from 'lucide-react'
import { cn } from 'src/lib/utils'

export const NavBackButton = ({
  className,
  onRequestClose,
  isBack,
  tintColor,
}: {
  onRequestClose: () => void
  isBack: boolean
  tintColor: string
} & HTMLProps<HTMLButtonElement>) => {
  return (
    <motion.button
      type="button"
      className={cn(
        'pointer-events-auto flex size-11 shrink-0 items-center justify-center focus:outline-none',
        className,
      )}
      onClick={onRequestClose}
      title=""
      whileTap={{ opacity: 0.6 }}
    >
      {isBack ? (
        <ChevronLeftIcon className={cn('size-6', tintColor)} />
      ) : (
        <X className={cn('size-6', tintColor)} />
      )}
    </motion.button>
  )
}
