import { z } from 'zod'

export const ThreatLevelSchema = z.enum(['Low', 'Medium', 'High', 'Critical'])
export const YokaiStatusSchema = z.enum(['active', 'captured'])

export const YokaiSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  threatLevel: ThreatLevelSchema,
  location: z.string().min(1),
  status: YokaiStatusSchema,
})

export const YokaiListSchema = z.array(YokaiSchema)

export type ThreatLevel = z.infer<typeof ThreatLevelSchema>
export type YokaiStatus = z.infer<typeof YokaiStatusSchema>
export type Yokai = z.infer<typeof YokaiSchema>

export const SSEEventSchema = z.object({
  type: z.literal('threat-level-update'),
  data: z.object({
    yokaiId: z.string(),
    newThreatLevel: ThreatLevelSchema,
  }),
})

export type SSEEvent = z.infer<typeof SSEEventSchema>

