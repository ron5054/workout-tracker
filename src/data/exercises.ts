import type { Exercise, MuscleGroup } from '../types'

export const MUSCLE_LABELS: Record<MuscleGroup, string> = {
  back: 'גב',
  arms: 'ידיים',
  legs: 'רגליים',
  chest: 'חזה',
  abs: 'בטן',
  shoulders: 'כתפיים',
}

export const MUSCLE_FILTERS: Array<{ id: MuscleGroup | 'all'; label: string }> = [
  { id: 'all', label: 'הכל' },
  { id: 'back', label: 'גב' },
  { id: 'chest', label: 'חזה' },
  { id: 'legs', label: 'רגליים' },
  { id: 'arms', label: 'ידיים' },
  { id: 'shoulders', label: 'כתפיים' },
  { id: 'abs', label: 'בטן' },
]

const pexels = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

// Public-domain photos from github.com/yuhonas/free-exercise-db
const freeDb = (folder: string, frame: 0 | 1 = 0) => ({
  image: `https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@main/exercises/${folder}/${frame}.jpg`,
  imageFallback: `https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/${folder}/${frame}.jpg`,
  imageFit: 'cover' as const,
})

export const EXERCISES: Exercise[] = [
  {
    id: 'lat-pulldown',
    name: 'פולי עליון',
    hint: 'משיכה מלמעלה לחזה',
    muscle: 'back',
    image: pexels(18060085),
    imageFallback: unsplash('photo-1534872724459-3a23213491fc'),
    imageFit: 'cover',
  },
  {
    id: 'seated-row',
    name: 'פולי חתירה',
    hint: 'חתירה בישיבה מול הפולי',
    muscle: 'back',
    image: pexels(3253498),
    imageFallback: pexels(4162482),
    imageFit: 'cover',
  },
  {
    id: 'tricep-pushdown',
    name: 'יד אחורית בפולי',
    hint: 'פשיטת מרפקים למטה',
    muscle: 'arms',
    image: pexels(29218854),
    imageFallback: pexels(29084391),
    imageFit: 'cover',
  },
  {
    id: 'bicep-cable',
    name: 'יד קדמית בפולי',
    hint: 'כפיפת מרפקים מהפולי התחתון',
    muscle: 'arms',
    image: pexels(1480520),
    imageFallback: pexels(31818704),
    imageFit: 'cover',
  },
  {
    id: 'leg-extension',
    name: 'פשיטת ירך בישיבה',
    hint: 'הארכת ברכיים בישיבה',
    muscle: 'legs',
    image: pexels(28731788),
    imageFallback: pexels(9152547),
    imageFit: 'cover',
  },
  {
    id: 'lying-legs',
    name: '4 ראשי שכיבה',
    hint: 'מכונת רגליים בשכיבה',
    muscle: 'legs',
    image: 'https://www.tevabari.co.il/images/article-new/361134620.jpg',
    imageFallback: pexels(28731788),
    imageFit: 'cover',
  },
  {
    id: 'smith-chest',
    name: 'לחיצת חזה בסמית משין',
    hint: 'לחיצת חזה במכונת סמית׳',
    muscle: 'chest',
    image:
      'https://www.onebody.co.il/wp-content/uploads/2018/04/benchpress_smithmachine-1024x596.png',
    imageFallback:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Smith_machine.webp/960px-Smith_machine.webp',
    imageFit: 'cover',
  },
  {
    id: 'dumbbell-chest',
    name: 'חזה דאמבלס',
    hint: 'לחיצת חזה עם משקולות יד',
    muscle: 'chest',
    image: pexels(29526383),
    imageFallback: unsplash('photo-1571019614242-c5c5dee9f50b'),
    imageFit: 'cover',
  },
  {
    id: 'seated-fly',
    name: 'פולי פלייס',
    hint: 'פתיחת ידיים בפולי לחזה',
    muscle: 'chest',
    image: 'https://i.ytimg.com/vi/Vgppg2kbPPU/maxresdefault.jpg',
    imageFallback: pexels(14616295),
    imageFit: 'cover',
  },
  {
    id: 'bosu-abs',
    name: 'בטן על בוסו',
    hint: 'כפיפות בטן על כדור בוסו',
    muscle: 'abs',
    image:
      'https://totalfitness.co.il/wp-content/uploads/2020/11/Inkedproducts1707_LI-430x430.jpg',
    imageFallback:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Half_ab_ball_or_BOSU_Ball.webp/960px-Half_ab_ball_or_BOSU_Ball.webp',
    imageFit: 'cover',
  },
  {
    id: 'smith-shoulders',
    name: "כתפיים בעמידה סמית'",
    hint: 'לחיצת כתפיים בעמידה בסמית׳',
    muscle: 'shoulders',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Smith_machine.webp/960px-Smith_machine.webp',
    imageFallback: pexels(7289236),
    imageFit: 'cover',
  },
  {
    id: 'tbar-row',
    name: 'חתירה טי בר',
    hint: 'רוכנים קדימה ומושכים מלמטה למעלה',
    muscle: 'back',
    image:
      'https://totalfitness.co.il/wp-content/uploads/2021/04/tb61-%EF%BC%8824.5965_result-430x430.jpg',
    imageFallback: unsplash('photo-1603287681836-b174ce5074c2'),
    imageFit: 'cover',
  },
  {
    id: 'cable-pullover',
    name: 'פול אובר בפולי',
    hint: 'משיכה בידיים ישרות מהפולי העליון',
    muscle: 'back',
    ...freeDb('Straight-Arm_Pulldown'),
  },
  {
    id: 'one-arm-row',
    name: 'חתירה "מסור"',
    hint: 'חתירה ביד אחת עם משקולת',
    muscle: 'back',
    ...freeDb('One-Arm_Dumbbell_Row'),
  },
  {
    id: 'pull-up',
    name: 'מתח',
    hint: 'עלייה במוט עד שהסנטר מעליו',
    muscle: 'back',
    ...freeDb('Pullups', 1),
  },
  {
    id: 'push-up',
    name: 'שכיבות סמיכה',
    hint: 'לחיצה מהרצפה במשקל גוף',
    muscle: 'chest',
    ...freeDb('Pushups'),
  },
  {
    id: 'seated-leg-curl',
    name: 'כפיפת ירך בישיבה',
    hint: 'כפיפת ברכיים במכונה בישיבה',
    muscle: 'legs',
    ...freeDb('Seated_Leg_Curl'),
  },
  {
    id: 'smith-squat',
    name: 'סקוואט בסמית׳',
    hint: 'כריעה במכונת סמית׳',
    muscle: 'legs',
    ...freeDb('Smith_Machine_Squat'),
  },
  {
    id: 'barbell-squat',
    name: 'סקוואט חופשי',
    hint: 'כריעה עם מוט על הגב',
    muscle: 'legs',
    ...freeDb('Barbell_Full_Squat', 1),
  },
  {
    id: 'hip-thrust',
    name: 'היפ טראסט',
    hint: 'הרמת אגן כשהגב נשען על ספסל',
    muscle: 'legs',
    ...freeDb('Barbell_Hip_Thrust', 1),
  },
  {
    id: 'bulgarian-split-squat',
    name: 'לאנג׳ בולגרי',
    hint: 'רגל אחורית מוגבהת על ספסל',
    muscle: 'legs',
    ...freeDb('Split_Squat_with_Dumbbells', 1),
    imageFit: 'contain', // portrait photo, cropping would hide the raised foot
  },
  {
    id: 'step-up',
    name: 'סטפ אפ',
    hint: 'עלייה על ספסל עם משקולות',
    muscle: 'legs',
    ...freeDb('Dumbbell_Step_Ups', 1),
  },
  {
    id: 'smith-lunge',
    name: 'לאנג׳ים בסמית׳',
    hint: 'מכרעים במכונת סמית׳',
    muscle: 'legs',
    ...freeDb('Smith_Single-Leg_Split_Squat'),
  },
  {
    id: 'walking-lunge',
    name: 'לאנג׳ים בהליכה',
    hint: 'צעדי מכרע קדימה',
    muscle: 'legs',
    ...freeDb('Bodyweight_Walking_Lunge', 1),
  },
  {
    id: 'deadlift',
    name: 'דדליפט',
    hint: 'הרמת מוט מהרצפה',
    muscle: 'legs',
    ...freeDb('Barbell_Deadlift'),
  },
  {
    id: 'romanian-deadlift',
    name: 'דדליפט רומני',
    hint: 'הטיית אגן לאחור בברכיים כמעט ישרות',
    muscle: 'legs',
    ...freeDb('Romanian_Deadlift'),
  },
  {
    id: 'cable-hip-extension',
    name: 'פשיטות ירך בפולי',
    hint: 'בעיטה לאחור מהפולי התחתון',
    muscle: 'legs',
    ...freeDb('One-Legged_Cable_Kickback', 1),
  },
  {
    id: 'cable-hip-abduction',
    name: 'הרחקת ירך בפולי',
    hint: 'הרמת הרגל הצידה מהפולי התחתון',
    muscle: 'legs',
    image:
      'https://www.strengthlog.com/wp-content/uploads/2025/04/cable-hip-abduction.gif',
    imageFallback:
      'https://imagedelivery.net/OKLW_GBqCRtDMXkLwALABQ/b19438b4-2fcc-4338-9983-1f1cc4685100/hero',
    imageFit: 'contain',
  },
  {
    id: 'machine-hip-abduction',
    name: 'הרחקת ירך במכונה',
    hint: 'פתיחת ברכיים בישיבה',
    muscle: 'legs',
    ...freeDb('Thigh_Abductor'),
  },
  {
    id: 'machine-hip-adduction',
    name: 'קירוב ירך במכונה',
    hint: 'סגירת ברכיים בישיבה',
    muscle: 'legs',
    ...freeDb('Thigh_Adductor'),
  },
  {
    id: 'roman-chair',
    name: 'פשיטות גו בכיסא רומי',
    hint: 'יישור הגב מתוך כפיפה',
    muscle: 'legs',
    ...freeDb('Hyperextensions_Back_Extensions'),
  },
  {
    id: 'smith-calf-raise',
    name: 'תאומים בסמית׳',
    hint: 'עלייה על קצות האצבעות',
    muscle: 'legs',
    ...freeDb('Smith_Machine_Calf_Raise'),
  },
  {
    id: 'db-overhead-extension',
    name: 'פשיטת מרפקים עם משקולת מאחורי הראש',
    hint: 'יד אחורית עם משקולת יד',
    muscle: 'arms',
    ...freeDb('Standing_Dumbbell_Triceps_Extension'),
  },
  {
    id: 'french-press',
    name: 'לחיצה צרפתית',
    hint: 'פשיטת מרפקים בשכיבה עם מוט',
    muscle: 'arms',
    ...freeDb('Lying_Triceps_Press'),
  },
  {
    id: 'cable-overhead-extension',
    name: 'פשיטת מרפק בפולי מאחורי הראש',
    hint: 'יד אחורית עם חבל מעל הראש',
    muscle: 'arms',
    ...freeDb('Cable_Rope_Overhead_Triceps_Extension'),
  },
  {
    id: 'barbell-curl',
    name: 'כפיפת מרפקים בעמידה כנגד מוט',
    hint: 'יד קדמית עם מוט',
    muscle: 'arms',
    ...freeDb('Barbell_Curl', 1),
  },
  {
    id: 'dumbbell-curl',
    name: 'כפיפת מרפק כנגד משקולות יד',
    hint: 'יד קדמית עם משקולות',
    muscle: 'arms',
    ...freeDb('Dumbbell_Bicep_Curl', 1),
  },
  {
    id: 'incline-curl',
    name: 'כפיפת מרפק בישיבה בשיפוע',
    hint: 'יד קדמית על ספסל משופע',
    muscle: 'arms',
    ...freeDb('Incline_Dumbbell_Curl'),
  },
  {
    id: 'barbell-shoulder-press',
    name: 'לחיצת כתפיים במוט',
    hint: 'לחיצת מוט מעל הראש',
    muscle: 'shoulders',
    ...freeDb('Standing_Military_Press', 1),
  },
  {
    id: 'seated-shoulder-press',
    name: 'לחיצת כתפיים בישיבה',
    hint: 'לחיצת משקולות מעל הראש בישיבה',
    muscle: 'shoulders',
    ...freeDb('Dumbbell_Shoulder_Press'),
  },
  {
    id: 'cable-rear-fly',
    name: 'הרחקה אופקית בקרוס אובר',
    hint: 'פתיחת ידיים בפולי לכתף אחורית',
    muscle: 'shoulders',
    ...freeDb('Cable_Rear_Delt_Fly', 1),
  },
  {
    id: 'upright-row',
    name: 'חתירה בעמידה',
    hint: 'משיכה למעלה לאורך הגוף',
    muscle: 'shoulders',
    ...freeDb('Upright_Barbell_Row'),
  },
  {
    id: 'face-pull',
    name: 'פייס פול',
    hint: 'משיכת חבל לכיוון הפנים',
    muscle: 'shoulders',
    ...freeDb('Face_Pull', 1),
  },
]

export const getExercise = (id: string) => EXERCISES.find((item) => item.id === id)
