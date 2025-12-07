import { Yokai, YokaiListSchema, YokaiSchema } from '@/shared/types/yokai'

const API_BASE = '/api/yokai'

export const yokaiApi = {
  async getAll(): Promise<Yokai[]> {
    const response = await fetch(API_BASE)
    if (!response.ok) {
      throw new Error('Failed to fetch yokai')
    }
    const data = await response.json()
    return YokaiListSchema.parse(data)
  },

  async capture(id: string): Promise<Yokai> {
    const response = await fetch(`${API_BASE}/${id}/capture`, {
      method: 'POST',
    })
    if (!response.ok) {
      throw new Error('Failed to capture yokai')
    }
    const data = await response.json()
    return YokaiSchema.parse(data)
  },
}

