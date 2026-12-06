import Link from 'next/link'

const links = [
  { href: '/termos', label: 'Termos de Serviço' },
  { href: '/privacidade', label: 'Política de Privacidade' },
  { href: '/exclusao-de-dados', label: 'Exclusão de Dados' },
]

export function LegalFooter() {
  return (
    <footer>
      <nav aria-label="Links legais">
        <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs">
          {links.map((link, index) => (
            <li key={link.href} className="flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-mission-muted">
                  {'•'}
                </span>
              )}
              <Link href={link.href} className="text-mission-text transition-colors hover:text-mission-gold">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  )
}
