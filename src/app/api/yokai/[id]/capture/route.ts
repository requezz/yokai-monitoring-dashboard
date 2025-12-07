import { NextResponse } from 'next/server'
import { getYokaiById, updateYokaiById } from '../../data'

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    await new Promise((resolve) => setTimeout(resolve, 800))

    const shouldFail = Math.random() < 0.3

    if (shouldFail) {
      return NextResponse.json(
        { error: 'Отряд зачистки не смог достичь цели. Попробуйте снова.' },
        { status: 500 }
      )
    }

    const yokai = getYokaiById(id)

    if (!yokai) {
      return NextResponse.json({ error: 'Yokai не найден' }, { status: 404 })
    }

    if (yokai.status === 'captured') {
      return NextResponse.json(
        { error: 'Yokai уже пойман' },
        { status: 400 }
      )
    }

    const updated = updateYokaiById(id, { status: 'captured' })

    return NextResponse.json(updated)
  } catch (error) {
    return NextResponse.json(
      { error: 'Ошибка при захвате yokai' },
      { status: 500 }
    )
  }
}

export const dynamic = 'force-dynamic'

