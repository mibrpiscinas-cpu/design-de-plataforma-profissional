'use client'

import { FormEvent, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Waves } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

type AuthFormProps = { mode: 'sign-in' | 'sign-up' }

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const isSignUp = mode === 'sign-up'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setPending(true)

    try {
      const result = isSignUp
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password, callbackURL: '/' })
        : await authClient.signIn.email({ email: email.trim(), password, callbackURL: '/' })

      if (result.error) {
        setError('Não foi possível concluir. Confira os dados e tente novamente.')
        return
      }

      router.replace('/')
      router.refresh()
    } catch {
      setError('Não foi possível concluir. Confira os dados e tente novamente.')
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="auth-layout">
      <section className="auth-card" aria-labelledby="auth-title">
        <Link className="auth-brand" href="/" aria-label="AquaPro — início">
          <span className="auth-brand-mark"><Waves aria-hidden="true" /></span>
          <span>AquaPro<span className="auth-brand-dot">.</span></span>
        </Link>
        <p className="auth-eyebrow">SUA JORNADA, DO SEU JEITO</p>
        <h1 id="auth-title">{isSignUp ? 'Crie sua conta' : 'Boas-vindas de volta'}</h1>
        <p className="auth-description">
          {isSignUp ? 'Salve seu progresso e conecte-se à comunidade aquática.' : 'Entre para continuar sua jornada profissional.'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <label className="auth-field">
              <span>Nome</span>
              <input autoComplete="name" required minLength={2} maxLength={80} value={name} onChange={(event) => setName(event.target.value)} placeholder="Seu nome" />
            </label>
          )}
          <label className="auth-field">
            <span>E-mail</span>
            <input type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@exemplo.com" />
          </label>
          <label className="auth-field">
            <span>Senha</span>
            <input type="password" autoComplete={isSignUp ? 'new-password' : 'current-password'} required minLength={8} maxLength={128} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo de 8 caracteres" />
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="auth-submit" type="submit" disabled={pending}>
            {pending ? 'Aguarde…' : isSignUp ? 'Criar conta' : 'Entrar'}
          </button>
        </form>

        <p className="auth-switch">
          {isSignUp ? 'Já tem uma conta?' : 'Ainda não tem conta?'}{' '}
          <Link href={isSignUp ? '/sign-in' : '/sign-up'}>{isSignUp ? 'Entrar' : 'Criar conta'}</Link>
        </p>
        <p className="auth-privacy">Seu progresso fica privado e vinculado à sua conta.</p>
      </section>
    </main>
  )
}
