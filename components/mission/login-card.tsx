'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Eye, EyeOff } from 'lucide-react'
import { AppleIcon, GoogleIcon } from './social-icons'

const fieldClass =
  'h-11 w-full rounded-lg border border-mission-field-border bg-mission-field px-3.5 text-sm text-mission-text placeholder:text-mission-muted outline-none transition-colors focus:border-mission-gold focus-visible:ring-2 focus-visible:ring-mission-gold/30'

const socialClass =
  'relative flex h-11 w-full items-center justify-center rounded-lg border border-mission-field-border bg-mission-field text-sm font-medium text-mission-text transition-colors hover:border-mission-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mission-gold/50'

export function LoginCard() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="flex w-full max-w-110 flex-col gap-6 rounded-2xl border border-mission-card-border bg-mission-card p-8">
      <h1 className="text-center text-2xl font-bold text-balance">Acessar a Missão</h1>

      <div className="flex flex-col gap-3">
        <button type="button" className={socialClass}>
          <AppleIcon className="absolute left-4 size-5 text-mission-text" />
          Apple
        </button>
        <button type="button" className={socialClass}>
          <GoogleIcon className="absolute left-4 size-5" />
          Google
        </button>
      </div>

      <div className="flex items-center gap-3" role="separator" aria-label="ou">
        <span className="h-px flex-1 bg-mission-field-border" />
        <span className="text-xs text-mission-muted">ou</span>
        <span className="h-px flex-1 bg-mission-field-border" />
      </div>

      <form className="flex flex-col gap-4" onSubmit={(event) => event.preventDefault()}>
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
              autoComplete="current-password"
              required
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
        </div>

        <button
          type="submit"
          className="mt-2 h-11 w-full rounded-lg bg-mission-gold text-sm font-bold text-mission-ink transition-colors hover:bg-mission-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mission-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-mission-card"
        >
          Entrar
        </button>
      </form>

      <div className="flex flex-col items-center gap-2 text-sm">
        <p>
          {'Não tem uma conta? '}
          <Link href="/cadastro" className="font-bold text-mission-gold hover:underline">
            Cadastrar
          </Link>
        </p>
        <Link href="/recuperar-senha" className="font-bold text-mission-gold hover:underline">
          Esqueci minha senha
        </Link>
      </div>
    </div>
  )
}
