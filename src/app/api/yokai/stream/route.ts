import { getYokaiStore, updateYokaiById, getRandomThreatLevel } from '../data'

export async function GET() {
  const encoder = new TextEncoder()

  const stream = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        const yokaiList = getYokaiStore()
        const activeYokai = yokaiList.filter((y) => y.status === 'active')

        if (activeYokai.length === 0) {
          return
        }

        const randomYokai =
          activeYokai[Math.floor(Math.random() * activeYokai.length)]

        let newThreatLevel = getRandomThreatLevel()
        while (newThreatLevel === randomYokai.threatLevel) {
          newThreatLevel = getRandomThreatLevel()
        }

        updateYokaiById(randomYokai.id, { threatLevel: newThreatLevel })

        const event = {
          type: 'threat-level-update',
          data: {
            yokaiId: randomYokai.id,
            newThreatLevel,
          },
        }

        const message = `data: ${JSON.stringify(event)}\n\n`
        controller.enqueue(encoder.encode(message))
      }, 5000)

      const cleanup = () => {
        clearInterval(interval)
      }

      ;(controller as any).cleanup = cleanup
    },
    cancel() {
      if ((this as any).cleanup) {
        ;(this as any).cleanup()
      }
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}

export const dynamic = 'force-dynamic'

