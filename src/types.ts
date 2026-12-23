export type MuscleGroup = 'back' | 'arms' | 'legs' | 'chest' | 'abs' | 'shoulders'

export type Exercise = {
  id: string
  name: string
  hint: string
  muscle: MuscleGroup
  image: string
  imageFallback?: string
  imageFit: 'cover' | 'contain'
}

export type SetDetail = {
  weight: number
  reps: number
}

export type WorkoutLog = {
  id: string
  exerciseId: string
  weight: number
  reps: number
  sets: number
  at: string
  setDetails?: SetDetail[]
}

export type LogValues = Pick<WorkoutLog, 'weight' | 'reps' | 'sets' | 'setDetails'>

export type StoredState = {
  version: 1
  logs: WorkoutLog[]
}
