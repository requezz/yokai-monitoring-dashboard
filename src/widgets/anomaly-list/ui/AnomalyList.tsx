'use client'

import { useYokaiList, YokaiCard } from '@/entities/yokai'
import { useCaptureYokai } from '@/features/capture-yokai'
import styles from './AnomalyList.module.scss'

export function AnomalyList() {
  const { data: yokaiList, isLoading, error } = useYokaiList()
  const { mutate: capture, isPending, variables } = useCaptureYokai()

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Загрузка данных о yokai...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <div className={styles.errorTitle}>Ошибка загрузки</div>
          <div className={styles.errorMessage}>
            Не удалось получить данные о духовных аномалиях
          </div>
        </div>
      </div>
    )
  }

  if (!yokaiList || yokaiList.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>Нет активных аномалий</div>
      </div>
    )
  }

  const activeCount = yokaiList.filter((y) => y.status === 'active').length
  const capturedCount = yokaiList.filter((y) => y.status === 'captured').length
  const criticalCount = yokaiList.filter(
    (y) => y.threatLevel === 'Critical' && y.status === 'active'
  ).length

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Yokai Monitoring Dashboard</h1>
        <p className={styles.subtitle}>
          Мониторинг духовных аномалий в режиме реального времени
        </p>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <div className={styles.statValue}>{activeCount}</div>
            <div className={styles.statLabel}>Активных</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>{capturedCount}</div>
            <div className={styles.statLabel}>Пойманных</div>
          </div>
          {criticalCount > 0 && (
            <div className={styles.statItem}>
              <div className={styles.statValue} style={{ color: '#ef4444' }}>
                {criticalCount}
              </div>
              <div className={styles.statLabel}>Критических</div>
            </div>
          )}
        </div>
      </div>

      <div className={styles.grid}>
        {yokaiList.map((yokai) => (
          <YokaiCard
            key={yokai.id}
            yokai={yokai}
            onCapture={capture}
            isCapturing={isPending && variables === yokai.id}
          />
        ))}
      </div>
    </div>
  )
}

