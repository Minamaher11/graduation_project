import { cn } from '@/lib/utils'

const WAVE_PATH = 'M0,64 C240,112 480,16 720,48 C960,80 1200,24 1440,64 L1440,120 L0,120 Z'

type WaveDividerProps = {
  className?: string
  flip?: boolean
}

export function WaveDivider({ className, flip = false }: WaveDividerProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={cn('pointer-events-none block h-full w-full', flip && 'rotate-180', className)}
    >
      <path d={WAVE_PATH} fill="currentColor" />
    </svg>
  )
}
