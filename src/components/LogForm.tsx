import { Minus, Plus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import type { LogValues, SetDetail } from '../types'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'

type LogFormProps = {
  lastWeight?: number
  lastReps?: number
  lastSets?: number
  lastSetDetails?: SetDetail[]
  submitLabel?: string
  onSubmit: (values: LogValues) => void
}

const bump = (value: number, delta: number) => Math.max(0, Math.round((value + delta) * 2) / 2)

// Keeps what is already there and copies the last set into any new rows.
const buildRows = (count: number, weight: number, reps: number, from: SetDetail[] = []) =>
  Array.from({ length: Math.max(1, count) }, (_, index) => ({
    weight: from[index]?.weight ?? from.at(-1)?.weight ?? weight,
    reps: from[index]?.reps ?? from.at(-1)?.reps ?? reps,
  }))

export const LogForm = ({
  lastWeight,
  lastReps = 10,
  lastSets = 3,
  lastSetDetails,
  submitLabel = 'שמירת סט',
  onSubmit,
}: LogFormProps) => {
  const [weight, setWeight] = useState(lastWeight ?? 20)
  const [reps, setReps] = useState(lastReps)
  const [sets, setSets] = useState(lastSets)
  const [perSet, setPerSet] = useState(false)
  const [rows, setRows] = useState(() =>
    buildRows(lastSets, lastWeight ?? 20, lastReps, lastSetDetails),
  )
  const [error, setError] = useState('')

  const updateRows = (next: SetDetail[]) => {
    setRows(next)
    setSets(next.length)
  }

  const patchRow = (index: number, patch: Partial<SetDetail>) =>
    setRows((current) => current.map((row, i) => (i === index ? { ...row, ...patch } : row)))

  const startPerSet = () => {
    const count = Number.isFinite(sets) && sets >= 1 ? sets : (lastSetDetails?.length ?? 3)
    updateRows(buildRows(count, weight, reps, lastSetDetails ?? rows))
    setPerSet(true)
  }

  const stopPerSet = () => {
    const last = rows.at(-1)
    if (last) {
      setWeight(last.weight)
      setReps(last.reps)
    }
    setSets(rows.length)
    setPerSet(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (perSet) {
      const invalid = rows.some(
        (row) =>
          !Number.isFinite(row.weight) ||
          row.weight <= 0 ||
          !Number.isFinite(row.reps) ||
          row.reps < 1,
      )
      if (invalid) {
        setError('בכל סט צריך משקל גדול מאפס ולפחות חזרה אחת')
        return
      }
      const last = rows[rows.length - 1]
      setError('')
      onSubmit({ weight: last.weight, reps: last.reps, sets: rows.length, setDetails: rows })
      return
    }
    if (!Number.isFinite(weight) || weight <= 0) {
      setError('צריך משקל גדול מאפס')
      return
    }
    if (!Number.isFinite(reps) || reps < 1) {
      setError('צריך לפחות חזרה אחת')
      return
    }
    if (!Number.isFinite(sets) || sets < 1) {
      setError('צריך לפחות סט אחד')
      return
    }
    setError('')
    onSubmit({ weight, reps, sets })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!perSet && (
        <>
        <div className="space-y-2">
          <Label htmlFor="weight">משקל (ק״ג)</Label>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={() => setWeight((value) => bump(value, -2.5))}
              aria-label="הורדת 2.5 קילו"
            >
              <Minus />
            </Button>
            <Input
              id="weight"
              inputMode="decimal"
              type="number"
              step="0.5"
              min="0"
              value={Number.isFinite(weight) ? weight : ''}
              onChange={(event) => setWeight(Number(event.target.value))}
              autoComplete="off"
              enterKeyHint="done"
              className="text-center text-xl font-bold"
            />
            <Button
              type="button"
              variant="secondary"
              size="icon"
              onClick={() => setWeight((value) => bump(value, 2.5))}
              aria-label="הוספת 2.5 קילו"
            >
              <Plus />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {[2.5, 5].map((delta) => (
              <Button
                key={delta}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setWeight((value) => bump(value, delta))}
              >
                +{delta}
              </Button>
            ))}
            {lastWeight != null && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setWeight(lastWeight)}
              >
                חזרה ל-{lastWeight}
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="reps">חזרות</Label>
            <Input
              id="reps"
              inputMode="numeric"
              type="number"
              min="1"
              autoComplete="off"
              value={Number.isFinite(reps) ? reps : ''}
              onChange={(event) => setReps(Number(event.target.value))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sets">סטים</Label>
            <Input
              id="sets"
              inputMode="numeric"
              type="number"
              min="1"
              autoComplete="off"
              value={Number.isFinite(sets) ? sets : ''}
              onChange={(event) => setSets(Number(event.target.value))}
            />
          </div>
        </div>
        </>
      )}

      {perSet && (
        <div className="space-y-3">
          {rows.map((row, index) => (
            <div
              key={index}
              className="space-y-2 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-zinc-200">סט {index + 1}</p>
                {rows.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => updateRows(rows.filter((_, i) => i !== index))}
                  >
                    מחיקה
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor={`set-weight-${index}`}>משקל</Label>
                  <Input
                    id={`set-weight-${index}`}
                    inputMode="decimal"
                    type="number"
                    step="0.5"
                    min="0"
                    autoComplete="off"
                    value={Number.isFinite(row.weight) ? row.weight : ''}
                    onChange={(event) => patchRow(index, { weight: Number(event.target.value) })}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`set-reps-${index}`}>חזרות</Label>
                  <Input
                    id={`set-reps-${index}`}
                    inputMode="numeric"
                    type="number"
                    min="1"
                    autoComplete="off"
                    value={Number.isFinite(row.reps) ? row.reps : ''}
                    onChange={(event) => patchRow(index, { reps: Number(event.target.value) })}
                  />
                </div>
              </div>
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={() => updateRows([...rows, { ...(rows.at(-1) ?? { weight, reps }) }])}
          >
            <Plus />
            הוספת סט
          </Button>
        </div>
      )}

      <Button
        type="button"
        variant={perSet ? 'secondary' : 'outline'}
        className="w-full"
        onClick={perSet ? stopPerSet : startPerSet}
      >
        {perSet ? 'חזרה למשקל אחיד לכל הסטים' : 'משקל וחזרות שונים לכל סט'}
      </Button>

      {error && <p className="text-sm text-rose-400">{error}</p>}

      <Button type="submit" className="w-full" size="lg">
        {submitLabel}
      </Button>
    </form>
  )
}
