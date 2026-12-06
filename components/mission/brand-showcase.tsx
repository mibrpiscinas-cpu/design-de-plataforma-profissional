import Image from 'next/image'

export function BrandShowcase({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <Image src="/images/sind-svaa-logo-v2.png" alt="" width={40} height={40} className="size-10 mix-blend-lighten" />
        <span className="text-2xl font-bold tracking-tight lowercase">missão</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-4">
        <Image
          src="/images/missao-jaguar.png"
          alt=""
          width={96}
          height={96}
          priority
          className="size-24 mix-blend-lighten"
        />
        <span className="text-6xl font-bold tracking-tighter lowercase">missão</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <p className="font-mission-display text-5xl font-semibold tracking-tight">
          O futuro é glorioso
        </p>
        <span className="h-0.75 w-8 rounded-full bg-mission-gold" />
      </div>
    </div>
  )
}
