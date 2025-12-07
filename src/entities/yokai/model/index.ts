import { useQuery } from '@tanstack/react-query'
import { yokaiApi } from '@/shared/api/yokai'

export const YOKAI_QUERY_KEY = 'yokai'

export function useYokaiList() {
  return useQuery({
    queryKey: [YOKAI_QUERY_KEY],
    queryFn: yokaiApi.getAll,
  })
}

