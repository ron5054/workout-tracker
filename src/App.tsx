import { Dumbbell } from 'lucide-react'
import { useMemo, useState } from 'react'
import { EXERCISES, MUSCLE_FILTERS } from './data/exercises'
import { useLogs } from './hooks/useLogs'
import { ExerciseCard } from './components/ExerciseCard'
import { ExerciseDetail } from './components/ExerciseDetail'
import { LogForm } from './components/LogForm'
import { Button } from './components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './components/ui/dialog'
import { describeSets, hasVariedSets } from './lib/sets'
import type { MuscleGroup } from './types'

export const App = () => {
  const { addLog, removeLog, lastLog, previousLog, logsByExercise, todayCount } = useLogs()
  const [filter, setFilter] = useState<MuscleGroup | 'all'>('all')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [quickId, setQuickId] = useState<string | null>(null)

  const selected = EXERCISES.find((item) => item.id === selectedId)
  const quick = EXERCISES.find((item) => item.id === quickId)
  const quickLast = quick ? lastLog(quick.id) : undefined

  const visible = useMemo(
    () => (filter === 'all' ? EXERCISES : EXERCISES.filter((item) => item.muscle === filter)),
    [filter],
  )

  if (selected) {
    return (
      <main className="app-shell min-h-full">
        <ExerciseDetail
          exercise={selected}
          logs={logsByExercise(selected.id)}
          onBack={() => setSelectedId(null)}
          onAdd={(values) => addLog({ exerciseId: selected.id, ...values })}
          onRemove={removeLog}
        />
      </main>
    )
  }

  return (
    <main className="app-shell min-h-full">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
        <header className="flex flex-col items-center gap-4 pt-2 text-center">
          <h1 dir="ltr" className="flex flex-col items-center gap-3">
            <img src={`${import.meta.env.BASE_URL}animo-logo.png`} alt="Animo" className="h-28 w-auto sm:h-32" />
            <span className="flex items-center gap-3 text-xs font-bold tracking-[0.35em] text-zinc-300 uppercase">
              <span aria-hidden className="h-px w-10 bg-gradient-to-r from-transparent to-brand" />
              <span className="-mr-[0.35em]">Fitness Tracker</span>
              <span aria-hidden className="h-px w-10 bg-gradient-to-l from-transparent to-brand" />
            </span>
          </h1>

          <div className="flex w-full max-w-md items-center justify-between gap-3 rounded-2xl border border-brand/20 bg-zinc-900/70 px-4 py-3">
            <p className="text-sm font-semibold text-zinc-100">
              {todayCount === 0
                ? 'היום עוד לא נרשם אימון'
                : `היום נרשמו ${todayCount} מכשירים`}
            </p>
            <p className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
              <Dumbbell className="size-3.5" />
              נשמר במכשיר
            </p>
          </div>
        </header>

        <div className="relative sticky top-[env(safe-area-inset-top)] z-20 -mx-4 border-b border-zinc-800/70 bg-[#0c0d10]/90 px-4 py-2 backdrop-blur-md before:absolute before:inset-x-0 before:bottom-full before:h-[env(safe-area-inset-top)] before:bg-[#0c0d10]/90">
          <div className="no-scrollbar flex gap-2 overflow-x-auto overscroll-x-contain pb-1 sm:justify-center">
            {MUSCLE_FILTERS.map((item) => (
              <Button
                key={item.id}
                size="sm"
                variant={filter === item.id ? 'default' : 'secondary'}
                onClick={() => setFilter(item.id)}
                className="h-11 min-w-11 shrink-0 px-4"
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              last={lastLog(exercise.id)}
              previous={previousLog(exercise.id)}
              onOpen={() => setSelectedId(exercise.id)}
              onQuickLog={() => setQuickId(exercise.id)}
            />
          ))}
        </section>
      </div>

      <Dialog open={Boolean(quick)} onOpenChange={(open) => !open && setQuickId(null)}>
        {quick && (
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{quick.name}</DialogTitle>
              <DialogDescription>
                {!quickLast
                  ? 'אין עדיין משקל אחרון. אפשר להתחיל מכאן.'
                  : hasVariedSets(quickLast)
                    ? describeSets(quickLast)
                    : `המשקל האחרון: ${quickLast.weight} ק״ג`}
              </DialogDescription>
            </DialogHeader>
            <LogForm
              key={quickLast?.id ?? quick.id}
              lastWeight={quickLast?.weight}
              lastReps={quickLast?.reps}
              lastSets={quickLast?.sets}
              lastSetDetails={quickLast?.setDetails}
              submitLabel="שמירה וסגירה"
              onSubmit={(values) => {
                addLog({ exerciseId: quick.id, ...values })
                setQuickId(null)
              }}
            />
          </DialogContent>
        )}
      </Dialog>
    </main>
  )
}

export default App
