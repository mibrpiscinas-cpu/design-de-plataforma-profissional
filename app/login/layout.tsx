import type { Metadata, Viewport } from 'next'
import { Inter, Oswald } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-mission-sans' })
const oswald = Oswald({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-mission-condensed',
})

export const metadata: Metadata = {
  title: 'Acessar a Missão — missão',
  description: 'Entre na sua conta missão. O futuro é glorioso.',
}

export const viewport: Viewport = {
  themeColor: '#0d0d0d',
  colorScheme: 'dark',
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} ${oswald.variable} bg-mission-bg font-mission text-mission-text`}>
      {children}
    </div>
  )
}
