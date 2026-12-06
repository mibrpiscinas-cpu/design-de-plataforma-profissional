import { BrandShowcase } from '@/components/mission/brand-showcase'
import { LoginCard } from '@/components/mission/login-card'
import { LegalFooter } from '@/components/mission/legal-footer'

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh flex-col lg:flex-row">
      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10">
        <div className="lg:hidden">
          <BrandShowcase compact />
        </div>
        <LoginCard />
        <LegalFooter />
      </section>
      <section aria-hidden="true" className="hidden flex-1 items-center justify-center lg:flex">
        <BrandShowcase />
      </section>
    </main>
  )
}
