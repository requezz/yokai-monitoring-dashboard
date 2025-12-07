'use client'

import { useCaptureYokai } from '../model/useCaptureYokai'

interface CaptureButtonProps {
  yokaiId: string
  disabled?: boolean
  className?: string
  children?: React.ReactNode
}

export function CaptureButton({
  yokaiId,
  disabled,
  className,
  children = 'Поймать',
}: CaptureButtonProps) {
  const { mutate: capture, isPending } = useCaptureYokai()

  const handleClick = () => {
    capture(yokaiId)
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isPending}
      className={className}
    >
      {isPending ? 'Захват...' : children}
    </button>
  )
}

