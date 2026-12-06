import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import GuardianDashboard from '@/components/guardian-dashboard'

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/login')

  return <GuardianDashboard user={{ name: session.user.name, email: session.user.email }} />
}
