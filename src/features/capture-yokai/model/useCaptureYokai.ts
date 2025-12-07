'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { yokaiApi } from '@/shared/api/yokai'
import { Yokai } from '@/shared/types/yokai'
import { YOKAI_QUERY_KEY } from '@/entities/yokai'
import { toast } from '@/shared/lib/toast'

export function useCaptureYokai() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: yokaiApi.capture,

    onMutate: async (yokaiId: string) => {
      await queryClient.cancelQueries({ queryKey: [YOKAI_QUERY_KEY] })

      const previousYokai = queryClient.getQueryData<Yokai[]>([YOKAI_QUERY_KEY])

      queryClient.setQueryData<Yokai[]>([YOKAI_QUERY_KEY], (old) => {
        if (!old) return old
        return old.map((yokai) =>
          yokai.id === yokaiId ? { ...yokai, status: 'captured' as const } : yokai
        )
      })

      return { previousYokai }
    },

    onSuccess: (data) => {
      toast.success(`${data.name} успешно пойман!`)
    },

    onError: (error, yokaiId, context) => {
      if (context?.previousYokai) {
        queryClient.setQueryData([YOKAI_QUERY_KEY], context.previousYokai)
      }
      toast.error('Не удалось поймать yokai. Попробуйте снова')
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [YOKAI_QUERY_KEY] })
    },
  })
}

