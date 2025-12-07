import { Yokai } from '@/shared/types/yokai'
import { getThreatLevelLabel } from '@/shared/lib/threat-level'
import styles from './YokaiCard.module.scss'

interface YokaiCardProps {
  yokai: Yokai
  onCapture?: (id: string) => void
  isCapturing?: boolean
}

export function YokaiCard({ yokai, onCapture, isCapturing }: YokaiCardProps) {
  const threatClass = styles[yokai.threatLevel.toLowerCase() as keyof typeof styles]
  const statusClass = styles[yokai.status as keyof typeof styles]

  const handleCapture = () => {
    if (onCapture && yokai.status === 'active') {
      onCapture(yokai.id)
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.name}>{yokai.name}</h3>
        <span className={`${styles.threatBadge} ${threatClass}`}>
          {getThreatLevelLabel(yokai.threatLevel)}
        </span>
      </div>

      <div className={styles.info}>
        <div className={styles.infoRow}>
          <span className={styles.label}>Локация:</span>
          <span>{yokai.location}</span>
        </div>
        <div className={styles.infoRow}>
          <span className={styles.label}>ID:</span>
          <span>{yokai.id}</span>
        </div>
      </div>

      <div className={styles.footer}>
        <span className={`${styles.status} ${statusClass}`}>
          {yokai.status === 'active' ? 'Активен' : 'Пойман'}
        </span>
        {onCapture && (
          <button
            className={styles.captureButton}
            onClick={handleCapture}
            disabled={yokai.status === 'captured' || isCapturing}
          >
            {isCapturing ? 'Захват...' : 'Поймать'}
          </button>
        )}
      </div>
    </div>
  )
}

