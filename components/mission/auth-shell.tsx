import { BrandShowcase } from './brand-showcase'
import { LegalFooter } from './legal-footer'

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col lg:flex-row">
      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-10">
        <div className="lg:hidden">
          <BrandShowcase compact />
        </div>
        {children}
        <LegalFooter />
      </section>
      <section aria-hidden="true" className="hidden flex-1 items-center justify-center lg:flex">
        <BrandShowcase />
      </section>
    </main>
  )
}
