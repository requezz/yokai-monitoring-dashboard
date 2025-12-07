'use client'

import { useSSE } from '../model/useSSE'

interface RealTimeProviderProps {
  children: React.ReactNode
}

export function RealTimeProvider({ children }: RealTimeProviderProps) {
  useSSE()
  return <>{children}</>
}

