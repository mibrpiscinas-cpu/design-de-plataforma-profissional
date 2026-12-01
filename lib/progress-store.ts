import 'server-only'

import { eq } from 'drizzle-orm'
import { db } from '@/lib/db'
import { xpProgress } from '@/lib/db/schema'

export async function getProgressForUser(userId: string) {
  await db.insert(xpProgress).values({ userId }).onConflictDoNothing()

  const [progress] = await db
    .select({ xp: xpProgress.xp, completedQuizzes: xpProgress.completedQuizzes, missionCompletedDate: xpProgress.missionCompletedDate })
    .from(xpProgress)
    .where(eq(xpProgress.userId, userId))
    .limit(1)

  if (!progress) throw new Error('Não foi possível carregar o progresso.')

  return {
    xp: progress.xp,
    completedQuizzes: progress.completedQuizzes,
    missionCompleted: progress.missionCompletedDate === new Date().toISOString().slice(0, 10),
  }
}
