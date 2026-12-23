import type { WorkoutLog } from '../types'
import { formatWeight } from './dates'

export const hasVariedSets = ({ setDetails }: WorkoutLog) =>
  Boolean(
    setDetails?.some(
      (set) => set.weight !== setDetails[0].weight || set.reps !== setDetails[0].reps,
    ),
  )

export const describeSets = (log: WorkoutLog) =>
  hasVariedSets(log)
    ? (log.setDetails ?? [])
        .map((set, index) => `סט ${index + 1}: ${formatWeight(set.weight)} × ${set.reps}`)
        .join(' · ')
    : `${log.sets} סטים × ${log.reps} חזרות`

export const summarizeSets = (log: WorkoutLog) =>
  hasVariedSets(log) ? `${log.sets} סטים שונים` : `${log.sets}×${log.reps}`
