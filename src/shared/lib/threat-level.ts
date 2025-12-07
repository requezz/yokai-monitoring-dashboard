import { ThreatLevel } from '@/shared/types/yokai'

export const getThreatLevelColor = (level: ThreatLevel): string => {
  const colors: Record<ThreatLevel, string> = {
    Low: '#22c55e',
    Medium: '#eab308',
    High: '#f97316',
    Critical: '#ef4444',
  }
  return colors[level]
}

export const getThreatLevelLabel = (level: ThreatLevel): string => {
  const labels: Record<ThreatLevel, string> = {
    Low: 'Низкая',
    Medium: 'Средняя',
    High: 'Высокая',
    Critical: 'Критическая',
  }
  return labels[level]
}

