'use client'

import { AnomalyList } from '@/widgets/anomaly-list'
import { RealTimeProvider } from '@/features/real-time-updates'
import styles from './page.module.scss'

export default function MonitoringPage() {
  return (
    <RealTimeProvider>
      <div className={styles.page}>
        <div className={styles.backgroundPattern} />
        <div className={styles.content}>
          <AnomalyList />
        </div>
      </div>
    </RealTimeProvider>
  )
}

