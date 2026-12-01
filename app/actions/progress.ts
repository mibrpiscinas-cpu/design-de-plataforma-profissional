'use server'

import { eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { xpProgress, type CompletedQuiz } from '@/lib/db/schema'

const answerKeys: Record<string, readonly number[]> = {
  sv: [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
  gpp: Array(20).fill(0),
  instr: Array(20).fill(0),
}

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Não autorizado.')
  return session.user.id
}

export async function completeDailyMission() {
  const userId = await getUserId()
  const today = new Date().toISOString().slice(0, 10)

  const result = await db.transaction(async (tx) => {
    await tx.insert(xpProgress).values({ userId }).onConflictDoNothing()
    const [current] = await tx
      .select()
      .from(xpProgress)
      .where(eq(xpProgress.userId, userId))
      .for('update')

    if (!current) throw new Error('Não foi possível carregar o progresso.')
    if (current.missionCompletedDate === today) {
      return { xpTotal: current.xp, missionCompleted: true, alreadyCompleted: true }
    }

    const [updated] = await tx
      .update(xpProgress)
      .set({ xp: current.xp + 40, missionCompletedDate: today, updatedAt: new Date() })
      .where(eq(xpProgress.userId, userId))
      .returning({ xp: xpProgress.xp })

    return { xpTotal: updated.xp, missionCompleted: true, alreadyCompleted: false }
  })

  return result
}

export async function completeQuiz(quizId: string, answers: number[]) {
  const userId = await getUserId()
  const key = answerKeys[quizId]

  if (!key || !Array.isArray(answers) || answers.length !== key.length) {
    throw new Error('Respostas inválidas.')
  }
  if (answers.some((answer) => !Number.isInteger(answer) || answer < 0 || answer > 3)) {
    throw new Error('Respostas inválidas.')
  }

  const score = answers.reduce((total, answer, index) => total + Number(answer === key[index]), 0)
  const result = await db.transaction(async (tx) => {
    await tx.insert(xpProgress).values({ userId }).onConflictDoNothing()
    const [current] = await tx
      .select()
      .from(xpProgress)
      .where(eq(xpProgress.userId, userId))
      .for('update')

    if (!current) throw new Error('Não foi possível carregar o progresso.')

    const completedQuizzes: CompletedQuiz[] = current.completedQuizzes ?? []
    const previous = completedQuizzes.find((quiz) => quiz.id === quizId)
    if (previous) {
      return { score: previous.score, earnedXp: 0, xpTotal: current.xp, alreadyCompleted: true }
    }

    const earnedXp = score * 5
    const [updated] = await tx
      .update(xpProgress)
      .set({
        xp: current.xp + earnedXp,
        completedQuizzes: [...completedQuizzes, { id: quizId, score }],
        updatedAt: new Date(),
      })
      .where(eq(xpProgress.userId, userId))
      .returning({ xp: xpProgress.xp })

    return { score, earnedXp, xpTotal: updated.xp, alreadyCompleted: false }
  })

  return result
}
