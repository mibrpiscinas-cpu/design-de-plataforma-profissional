import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import GuardianDashboard from '@/components/guardian-dashboard'
import { auth } from '@/lib/auth'
import { getProgressForUser } from '@/lib/progress-store'

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/sign-in')

  const progress = await getProgressForUser(session.user.id)

  return (
    <GuardianDashboard
      userName={session.user.name}
      initialXp={progress.xp}
      initialMissionCompleted={progress.missionCompleted}
      initialCompletedQuizzes={progress.completedQuizzes}
    />
  )
}
