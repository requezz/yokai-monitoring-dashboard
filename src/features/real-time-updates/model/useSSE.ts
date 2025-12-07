'use client'

import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { SSEEventSchema } from '@/shared/types/yokai'
import { YOKAI_QUERY_KEY } from '@/entities/yokai'
import { Yokai } from '@/shared/types/yokai'
import { toast } from '@/shared/lib/toast'

export function useSSE() {
  const queryClient = useQueryClient()

  useEffect(() => {
    let eventSource: EventSource | null = null
    let reconnectTimeout: NodeJS.Timeout

    const connect = () => {
      eventSource = new EventSource('/api/yokai/stream')

      eventSource.onmessage = (event) => {
        try {
          const parsedData = JSON.parse(event.data)
          const validated = SSEEventSchema.parse(parsedData)

          if (validated.type === 'threat-level-update') {
            const { yokaiId, newThreatLevel } = validated.data

            queryClient.setQueryData<Yokai[]>([YOKAI_QUERY_KEY], (old) => {
              if (!old) return old

              const updatedYokai = old.find((y) => y.id === yokaiId)
              if (updatedYokai) {
                toast.info(
                  `${updatedYokai.name}: уровень угрозы изменился на ${newThreatLevel}`
                )
              }

              return old.map((yokai) =>
                yokai.id === yokaiId
                  ? { ...yokai, threatLevel: newThreatLevel }
                  : yokai
              )
            })
          }
        } catch (error) {
          console.error('Failed to parse SSE event:', error)
        }
      }

      eventSource.onerror = (error) => {
        console.error('SSE error:', error)
        eventSource?.close()

        reconnectTimeout = setTimeout(() => {
          console.log('Reconnecting to SSE...')
          connect()
        }, 3000)
      }
    }

    connect()

    return () => {
      eventSource?.close()
      clearTimeout(reconnectTimeout)
    }
  }, [queryClient])
}

