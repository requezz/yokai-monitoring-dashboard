import { Yokai, ThreatLevel } from '@/shared/types/yokai'

export const initialYokaiData: Yokai[] = [
  {
    id: '1',
    name: 'Kitsune',
    threatLevel: 'Low',
    location: 'Shibuya District',
    status: 'active',
  },
  {
    id: '2',
    name: 'Oni',
    threatLevel: 'Critical',
    location: 'Shinjuku District',
    status: 'active',
  },
  {
    id: '3',
    name: 'Tengu',
    threatLevel: 'High',
    location: 'Harajuku District',
    status: 'active',
  },
  {
    id: '4',
    name: 'Kappa',
    threatLevel: 'Medium',
    location: 'Asakusa District',
    status: 'active',
  },
  {
    id: '5',
    name: 'Yurei',
    threatLevel: 'High',
    location: 'Roppongi District',
    status: 'active',
  },
  {
    id: '6',
    name: 'Tanuki',
    threatLevel: 'Low',
    location: 'Akihabara District',
    status: 'active',
  },
  {
    id: '7',
    name: 'Jorogumo',
    threatLevel: 'Critical',
    location: 'Ginza District',
    status: 'active',
  },
  {
    id: '8',
    name: 'Nekomata',
    threatLevel: 'Medium',
    location: 'Ikebukuro District',
    status: 'active',
  },
]

let yokaiStore = [...initialYokaiData]

export const getYokaiStore = () => yokaiStore

export const updateYokaiStore = (newData: Yokai[]) => {
  yokaiStore = newData
}

export const getYokaiById = (id: string) => {
  return yokaiStore.find((y) => y.id === id)
}

export const updateYokaiById = (id: string, updates: Partial<Yokai>) => {
  const index = yokaiStore.findIndex((y) => y.id === id)
  if (index !== -1) {
    yokaiStore[index] = { ...yokaiStore[index], ...updates }
    return yokaiStore[index]
  }
  return null
}

export const getRandomThreatLevel = (): ThreatLevel => {
  const levels: ThreatLevel[] = ['Low', 'Medium', 'High', 'Critical']
  return levels[Math.floor(Math.random() * levels.length)]
}

