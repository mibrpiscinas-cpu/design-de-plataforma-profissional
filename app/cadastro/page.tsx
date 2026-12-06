import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { AuthShell } from '@/components/mission/auth-shell'
import { LoginCard } from '@/components/mission/login-card'

export default async function CadastroPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (session?.user) redirect('/')

  return (
    <AuthShell>
      <LoginCard mode="sign-up" />
    </AuthShell>
  )
}
