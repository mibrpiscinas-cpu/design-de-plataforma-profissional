'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { AppleIcon, GoogleIcon } from './social-icons'

const fieldClass =
  'h-11 w-full rounded-lg border border-mission-field-border bg-mission-field px-3.5 text-sm text-mission-text placeholder:text-mission-muted outline-none transition-colors focus:border-mission-gold focus-visible:ring-2 focus-visible:ring-mission-gold/30'

const socialClass =
  'relative flex h-11 w-full items-center justify-center rounded-lg border border-mission-field-border bg-mission-field text-sm font-medium text-mission-text transition-colors disabled:cursor-not-allowed disabled:opacity-50'

type Mode = 'sign-in' | 'sign-up'

const copy = {
  'sign-in': {
    title: 'Acessar a Missão',
    submit: 'Entrar',
    error: 'E-mail ou senha inválidos.',
  },
  'sign-up': {
    title: 'Criar sua conta',
    submit: 'Cadastrar',
    error: 'Não foi possível criar a conta. Verifique os dados e tente novamente.',
  },
} as const

export function LoginCard({ mode = 'sign-in' }: { mode?: Mode }) {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const text = copy[mode]

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPending(true)

    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')

    const { error: authError } =
      mode === 'sign-up'
        ? await authClient.signUp.email({
            email,
            password,
            name: String(form.get('name') ?? '').trim(),
          })
        : await authClient.signIn.email({ email, password })

    if (authError) {
      console.error('Auth error:', authError)
      setError(text.error)
      setPending(false)
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <div className="flex w-full max-w-110 flex-col gap-6 rounded-2xl border border-mission-card-border bg-mission-card px-5 py-7 sm:p-8">
      <h1 className="text-center text-2xl font-bold text-balance">{text.title}</h1>

      <div className="flex flex-col gap-3">
        <button type="button" className={socialClass} disabled title="Em breve">
          <AppleIcon className="absolute left-4 size-5 text-mission-text" />
          Apple
        </button>
        <button type="button" className={socialClass} disabled title="Em breve">
          <GoogleIcon className="absolute left-4 size-5" />
          Google
        </button>
      </div>

      <div className="flex items-center gap-3" role="separator" aria-label="ou">
        <span className="h-px flex-1 bg-mission-field-border" />
        <span className="text-xs text-mission-muted">ou</span>
        <span className="h-px flex-1 bg-mission-field-border" />
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate={false}>
        {mode === 'sign-up' && (
          <div className="flex flex-col gap-2">
            <label htmlFor="mission-name" className="text-xs font-medium">
              Nome
            </label>
            <input
              id="mission-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Seu nome"
              className={fieldClass}
            />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <label htmlFor="mission-id" className="text-xs font-medium">
            ID
          </label>
          <input
            id="mission-id"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="voce@exemplo.com"
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="mission-password" className="text-xs font-medium">
            Senha
          </label>
          <div className="relative">
            <input
              id="mission-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'sign-up' ? 'new-password' : 'current-password'}
              required
              minLength={8}
              placeholder="••••••••"
              className={`${fieldClass} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-mission-muted transition-colors hover:text-mission-text focus-visible:outline-none focus-visible:text-mission-gold"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {mode === 'sign-up' && <p className="text-xs text-mission-muted">Mínimo de 8 caracteres.</p>}
        </div>

        {error && (
          <p role="alert" className="text-sm text-mission-gold">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-mission-gold text-sm font-bold text-mission-ink transition-colors hover:bg-mission-gold-hover disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mission-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-mission-card"
        >
          {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
          {text.submit}
        </button>
      </form>

      <div className="flex flex-col items-center gap-2 text-center text-sm">
        {mode === 'sign-in' ? (
          <>
            <p>
              {'Não tem uma conta? '}
              <Link href="/cadastro" className="font-bold text-mission-gold hover:underline">
                Cadastrar
              </Link>
            </p>
            <Link href="/recuperar-senha" className="font-bold text-mission-gold hover:underline">
              Esqueci minha senha
            </Link>
          </>
        ) : (
          <p>
            {'Já tem uma conta? '}
            <Link href="/login" className="font-bold text-mission-gold hover:underline">
              Entrar
            </Link>
          </p>
        )}
      </div>
    </div>
  )
}
