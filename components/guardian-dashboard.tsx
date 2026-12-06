'use client'

import { useMemo, useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Award, Bell, BriefcaseBusiness,
  ChevronDown, ChevronRight, CircleHelp, Clock3, Compass, Crown, Flame,
  HeartHandshake, Home, MapPin, Menu, MessageCircle, Plus, Search, Shield,
  ShieldCheck, Sparkles, Star, Target, Trophy, UserRound, Users, Wallet,
  Waves, X, Zap, LogOut,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

type SessionUser = { name: string; email: string }

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || 'Você'
}

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const letters = parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? 'VO').slice(0, 2)
  return letters.toUpperCase()
}

type Member = { name: string; handle: string; role: string; state: string; city: string; xp: string; initials: string; color: string }

const members: Member[] = [
  { name: 'Mariana Costa', handle: '@marianacosta', role: 'SVAA · GPP', state: 'SP', city: 'São Paulo', xp: '18.420', initials: 'MC', color: 'rose' },
  { name: 'Rafael Oliveira', handle: '@rafa.oliveira', role: 'GPP · INSTR', state: 'RJ', city: 'Rio de Janeiro', xp: '16.890', initials: 'RO', color: 'blue' },
  { name: 'Camila Santos', handle: '@camilasantos', role: 'OPP · GPP', state: 'MG', city: 'Belo Horizonte', xp: '15.240', initials: 'CS', color: 'violet' },
  { name: 'Pedro Henrique', handle: '@pedrohenrique', role: 'SVAA', state: 'BA', city: 'Salvador', xp: '13.780', initials: 'PH', color: 'amber' },
  { name: 'Ana Beatriz Lima', handle: '@anabeatriz', role: 'GPP · INSTR', state: 'PR', city: 'Curitiba', xp: '12.350', initials: 'AL', color: 'teal' },
  { name: 'Lucas Ferreira', handle: '@lucasferreira', role: 'OPP · GPP', state: 'SC', city: 'Florianópolis', xp: '11.960', initials: 'LF', color: 'blue' },
  { name: 'Bruna Almeida', handle: '@brunaalmeida', role: 'SVAA · INSTR', state: 'PE', city: 'Recife', xp: '10.840', initials: 'BA', color: 'rose' },
  { name: 'Thiago Martins', handle: '@thiagomartins', role: 'GPP', state: 'DF', city: 'Brasília', xp: '9.720', initials: 'TM', color: 'violet' },
  { name: 'Juliana Rocha', handle: '@julianarocha', role: 'OPP · INSTR', state: 'GO', city: 'Goiânia', xp: '8.910', initials: 'JR', color: 'amber' },
  { name: 'Diego Carvalho', handle: '@diegocarvalho', role: 'GPP · OPP', state: 'CE', city: 'Fortaleza', xp: '8.450', initials: 'DC', color: 'teal' },
  { name: 'Você', handle: '@seuperfil', role: 'SVAA · GPP', state: 'SP', city: 'Campinas', xp: '7.240', initials: 'VO', color: 'navy' },
]

const navItems = [
  { label: 'Visão geral', icon: Home, id: 'overview' },
  { label: 'Meu perfil', icon: UserRound, id: 'profile' },
  { label: 'Ranking', icon: Trophy, id: 'ranking' },
  { label: 'Oportunidades', icon: Compass, id: 'opportunities' },
  { label: 'Carteira digital', icon: Wallet, id: 'wallet' },
]
const stateNames = ['Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal', 'Espírito Santo', 'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul', 'Minas Gerais', 'Pará', 'Paraíba', 'Paraná', 'Pernambuco', 'Piauí', 'Rio de Janeiro', 'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia', 'Roraima', 'Santa Catarina', 'São Paulo', 'Sergipe', 'Tocantins']

function Badge({ children, tone = 'blue' }: { children: React.ReactNode; tone?: string }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

function Avatar({ member, size = 'normal' }: { member: Pick<Member, 'initials' | 'color'>; size?: 'normal' | 'small' | 'large' }) {
  return <div className={`avatar avatar-${member.color} avatar-${size}`} aria-hidden="true">{member.initials}</div>
}

function Sidebar({ active, setActive, open, close, user }: { active: string; setActive: (id: string) => void; open: boolean; close: () => void; user: SessionUser }) {
  const router = useRouter()
  const [signingOut, setSigningOut] = useState(false)
  async function handleSignOut() {
    setSigningOut(true)
    await authClient.signOut()
    router.push('/login')
    router.refresh()
  }
  return <>
    {open && <button className="mobile-scrim" aria-label="Fechar menu" onClick={close} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <a className="brand" href="#overview" onClick={() => setActive('overview')}>
        <div className="brand-mark"><Waves size={21} strokeWidth={2.4} /></div>
        <span>aquapro<span className="brand-dot">.</span><small>COMUNIDADE AQUÁTICA</small></span>
        <button className="sidebar-close" onClick={(event) => { event.preventDefault(); close() }} aria-label="Fechar menu"><X size={18} /></button>
      </a>
      <div className="side-label">MENU PRINCIPAL</div>
      <nav className="side-nav" aria-label="Navegação principal">
        {navItems.map(({ label, icon: Icon, id }) => <a key={id} href={`#${id}`} onClick={() => { setActive(id); close() }} className={`nav-link ${active === id ? 'nav-active' : ''}`}>
          <Icon size={18} strokeWidth={1.9} /><span>{label}</span>{id === 'opportunities' && <span className="nav-count">8</span>}
        </a>)}
      </nav>
      <div className="side-label side-label-spaced">SUA JORNADA</div>
      <div className="journey-card">
        <div className="journey-icon"><Target size={17} /></div>
        <div><b>Missões diárias</b><span>2 de 3 concluídas</span></div>
        <ChevronRight size={15} className="journey-arrow" />
        <div className="mini-progress"><span style={{ width: '66%' }} /></div>
      </div>
      <div className="sidebar-bottom">
        <div className="help-link"><CircleHelp size={17} /><span>Central de ajuda</span></div>
        <div className="sidebar-user"><div className="user-mini">{initialsOf(user.name)}</div><div className="user-mini-info"><b>{user.name}</b><span>{user.email}</span></div><button type="button" className="sign-out-button" onClick={handleSignOut} disabled={signingOut} aria-label="Sair da conta" title="Sair"><LogOut size={15} /></button></div>
      </div>
    </aside>
  </>
}

function Header({ onMenu, user }: { onMenu: () => void; user: SessionUser }) {
  return <header className="topbar">
    <button className="mobile-menu" aria-label="Abrir menu" onClick={onMenu}><Menu size={20} /></button>
    <div className="breadcrumb">Início <ChevronRight size={14} /> <b>Visão geral</b></div>
    <div className="top-actions">
      <div className="online-pill"><span /> Comunidade ativa</div>
      <button className="icon-button notification-button" aria-label="Notificações"><Bell size={18} /><i /></button>
      <div className="top-avatar" title={user.email}>{initialsOf(user.name)}</div>
    </div>
  </header>
}

function Welcome({ name }: { name: string }) {
  return <section className="welcome-row" id="overview">
    <div><div className="eyebrow"><Sparkles size={14} /> QUARTA-FEIRA, 18 DE JUNHO</div><h1>Bom dia, {name} <span className="wave-hand">✦</span></h1><p>Seu próximo nível está mais perto do que você imagina.</p></div>
    <div className="welcome-streak"><div className="streak-icon"><Flame size={19} fill="currentColor" /></div><div><strong>7 dias</strong><span>de sequência</span></div><div className="streak-dots"><i /><i /><i /><i /><i /><i /><i className="dot-today" /></div></div>
  </section>
}

function ProgressCard() {
  return <section className="progress-card" id="profile">
    <div className="progress-glow" />
    <div className="progress-main">
      <div className="level-label"><span className="level-gem"><Zap size={13} fill="currentColor" /></span> SUA JORNADA</div>
      <div className="level-title"><h2>Nível 24</h2><Badge tone="gold">OURO</Badge></div>
      <p className="progress-subtitle">Guardião em ascensão</p>
      <div className="xp-row"><span>7.240 XP</span><span>Próximo nível <b>8.000 XP</b></span></div>
      <div className="xp-bar" role="progressbar" aria-label="Progresso para o próximo nível" aria-valuenow={72} aria-valuemin={0} aria-valuemax={100}><span /></div>
      <div className="xp-foot"><span>760 XP para o nível 25</span><span>72%</span></div>
    </div>
    <div className="progress-divider" />
    <div className="progress-stats">
      <div className="stat-cell"><div className="stat-icon mint"><Zap size={17} /></div><div><b>7.240</b><span>Pontos XP</span></div><ArrowUpRight size={14} className="stat-trend" /></div>
      <div className="stat-cell"><div className="stat-icon peach"><Flame size={17} /></div><div><b>7 dias</b><span>Sequência atual</span></div><ArrowUpRight size={14} className="stat-trend" /></div>
      <div className="stat-cell"><div className="stat-icon lilac"><Users size={17} /></div><div><b>128</b><span>Aliados</span></div><ArrowUpRight size={14} className="stat-trend" /></div>
    </div>
    <div className="progress-decoration"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core"><ShieldCheck size={34} /></div><div className="orbit-dot dot-one" /><div className="orbit-dot dot-two" /><div className="orbit-dot dot-three" /></div>
  </section>
}

function RankingCard() {
  const [scope, setScope] = useState('Nacional')
  const [expanded, setExpanded] = useState(false)
  const [search, setSearch] = useState('')
  const [state, setState] = useState('São Paulo')
  const [city, setCity] = useState('São Paulo')
  const listed = useMemo(() => {
    const stateCodes: Record<string, string> = { 'Acre': 'AC', 'Alagoas': 'AL', 'Amapá': 'AP', 'Amazonas': 'AM', 'Bahia': 'BA', 'Ceará': 'CE', 'Distrito Federal': 'DF', 'Espírito Santo': 'ES', 'Goiás': 'GO', 'Maranhão': 'MA', 'Mato Grosso': 'MT', 'Mato Grosso do Sul': 'MS', 'Minas Gerais': 'MG', 'Pará': 'PA', 'Paraíba': 'PB', 'Paraná': 'PR', 'Pernambuco': 'PE', 'Piauí': 'PI', 'Rio de Janeiro': 'RJ', 'Rio Grande do Norte': 'RN', 'Rio Grande do Sul': 'RS', 'Rondônia': 'RO', 'Roraima': 'RR', 'Santa Catarina': 'SC', 'São Paulo': 'SP', 'Sergipe': 'SE', 'Tocantins': 'TO' }
    const filtered = members.filter((member) => {
      const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase()) || member.handle.includes(search.toLowerCase())
      const matchesScope = scope === 'Estadual' ? member.state === stateCodes[state] : scope === 'Municipal' ? member.city === city : true
      return matchesSearch && matchesScope
    })
    if (expanded || search || scope !== 'Nacional') return filtered
    return [...filtered.slice(0, 10), ...filtered.filter((member) => member.name === 'Você')]
  }, [city, expanded, scope, search, state])
  return <section className="card ranking-card" id="ranking">
    <div className="card-heading ranking-heading">
      <div><div className="section-kicker"><Trophy size={15} /> DESTAQUES DA COMUNIDADE</div><h2>Ranking profissional</h2><p>Reconhecimento para quem faz a diferença.</p></div>
      <button className="text-link hide-small" onClick={() => setExpanded(!expanded)}>{expanded ? 'Ver menos' : 'Ver ranking completo'} <ArrowRight size={15} /></button>
    </div>
    <div className="rank-controls">
      <div className="segmented" role="tablist" aria-label="Abrangência do ranking">{['Nacional', 'Estadual', 'Municipal'].map((item) => <button key={item} role="tab" aria-selected={scope === item} className={scope === item ? 'segment-active' : ''} onClick={() => setScope(item)}>{item}</button>)}</div>
      {scope === 'Estadual' && <label className="select-wrap"><MapPin size={14} /><select aria-label="Selecionar estado" value={state} onChange={(event) => setState(event.target.value)}>{stateNames.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></label>}
      {scope === 'Municipal' && <label className="select-wrap"><MapPin size={14} /><select aria-label="Selecionar cidade" value={city} onChange={(event) => setCity(event.target.value)}>{['São Paulo', 'Campinas', 'Rio de Janeiro', 'Belo Horizonte', 'Salvador', 'Curitiba', 'Florianópolis', 'Recife', 'Brasília', 'Goiânia', 'Fortaleza'].map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={14} /></label>}
      <label className="search-box"><Search size={15} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar profissional" aria-label="Buscar profissional no ranking" /></label>
    </div>
    <div className="rank-table-wrap"><table className="rank-table"><thead><tr><th>POSIÇÃO</th><th>PROFISSIONAL</th><th>QUALIFICAÇÕES</th><th>ESTADO</th><th className="xp-column">XP TOTAL</th><th aria-label="Ação" /></tr></thead><tbody>
      {listed.map((member, index) => <tr key={member.handle} className={member.name === 'Você' ? 'current-member' : ''}>
        <td><div className={`rank-number ${member.name !== 'Você' && index < 3 ? `rank-top rank-${index + 1}` : ''}`}>{member.name === 'Você' ? '#11' : index + 1}</div></td>
        <td><div className="member-cell"><Avatar member={member} size="small" /><div><b>{member.name}</b><span>{member.handle} <i>·</i> ID #{String(48219 - index * 317).padStart(5, '0')}</span></div>{member.name === 'Você' && <span className="you-tag">VOCÊ</span>}</div></td>
        <td><span className="qualifications">{member.role}</span></td><td><span className="state-chip">{member.state}</span></td><td className="xp-column"><b className="xp-value">{member.xp}</b></td><td><button className="row-action" aria-label={`Ver perfil de ${member.name}`}><ArrowRight size={15} /></button></td>
      </tr>)}
    </tbody></table>{listed.length === 0 && <div className="empty-results">Nenhum profissional encontrado.</div>}</div>
    <div className="rank-footer"><span><span className="live-dot" /> Atualizado agora</span><button className="text-link show-small" onClick={() => setExpanded(!expanded)}>{expanded ? 'Ver menos' : 'Ver mais'} <ArrowRight size={15} /></button><span>Você está em <b>#11</b> no Brasil</span></div>
  </section>
}

function SupportCard() {
  return <section className="support-card">
    <div className="support-top"><div className="support-icon"><HeartHandshake size={19} /></div><Badge tone="mint">VAQUINHA ATIVA</Badge><span className="support-menu">···</span></div>
    <h3>Equipamento que salva</h3><p>Ajude profissionais a terem os equipamentos necessários para proteger mais vidas.</p>
    <div className="support-amount"><strong>R$ 8.450</strong><span>de R$ 12.000</span></div>
    <div className="fund-progress" role="progressbar" aria-label="Arrecadação da vaquinha" aria-valuenow={70} aria-valuemin={0} aria-valuemax={100}><span /></div>
    <div className="fund-meta"><span>70% arrecadado</span><span>42 apoiadores</span></div>
    <button className="support-button">Apoiar vaquinha <ArrowRight size={15} /></button>
  </section>
}

function MissionsCard() {
  return <section className="card missions-card">
    <div className="card-heading compact-heading"><div><div className="section-kicker"><Target size={15} /> SUA JORNADA</div><h2>Missões do dia</h2></div><button className="round-arrow" aria-label="Ver todas as missões"><ArrowRight size={16} /></button></div>
    <div className="mission-list">
      <div className="mission-item mission-done"><div className="mission-check"><ShieldCheck size={16} /></div><div className="mission-copy"><b>Complete seu perfil</b><span>Perfil completo</span></div><Badge tone="mint">+50 XP</Badge></div>
      <div className="mission-item mission-done"><div className="mission-check"><Users size={16} /></div><div className="mission-copy"><b>Conecte-se com 1 aliado</b><span>Concluída hoje</span></div><Badge tone="mint">+30 XP</Badge></div>
      <div className="mission-item"><div className="mission-pending"><MessageCircle size={16} /></div><div className="mission-copy"><b>Compartilhe conhecimento</b><span>Interaja na comunidade</span></div><Badge tone="gold">+40 XP</Badge></div>
    </div>
    <div className="mission-bottom"><span>2 de 3 missões concluídas</span><div className="mission-progress"><span /></div></div>
  </section>
}

function OpportunityCard() {
  const [filter, setFilter] = useState('Todas')
  const [term, setTerm] = useState('')
  const jobs = [
    { title: 'Guardião de Piscina', company: 'Clube Náutico Paulista', place: 'Pinheiros, São Paulo · 2,4 km', pay: 'R$ 280', type: 'Diária', tag: 'GPP', color: 'aqua' },
    { title: 'Salva-Vidas — fim de semana', company: 'Parque das Águas', place: 'Morumbi, São Paulo · 5,1 km', pay: 'R$ 320', type: 'Diária', tag: 'SVAA', color: 'coral' },
  ]
  const visible = jobs.filter((job) => (filter === 'Todas' || job.tag === filter) && `${job.title} ${job.company} ${job.place}`.toLowerCase().includes(term.toLowerCase()))
  return <section className="card opportunities-card" id="opportunities">
    <div className="card-heading opportunities-heading"><div><div className="section-kicker"><Compass size={15} /> CONECTE-SE AO MERCADO</div><h2>Oportunidades perto de você</h2><p>Encontre vagas alinhadas com sua experiência.</p></div><button className="text-link hide-small">Explorar mapa <ArrowRight size={15} /></button></div>
    <div className="opportunity-toolbar"><label className="search-box opportunity-search"><Search size={15} /><input placeholder="Cidade, bairro ou empresa" aria-label="Buscar oportunidades" value={term} onChange={(event) => setTerm(event.target.value)} /></label><div className="filter-chips">{['Todas', 'GPP', 'SVAA'].map((item) => <button key={item} className={filter === item ? 'filter-selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
    <div className="opportunity-list">{visible.map((job) => <article className="opportunity-item" key={job.title}>
      <div className={`company-mark ${job.color}`}><Waves size={19} /></div><div className="opportunity-copy"><div className="job-title-line"><h3>{job.title}</h3><Badge tone={job.tag === 'GPP' ? 'blue' : 'coral'}>{job.tag}</Badge></div><b>{job.company}</b><span><MapPin size={12} /> {job.place}</span></div><div className="job-pay"><strong>{job.pay}</strong><span>/{job.type.toLowerCase()}</span></div><button className="row-action job-arrow" aria-label={`Ver vaga ${job.title}`}><ArrowRight size={15} /></button>
    </article>)}{visible.length === 0 && <div className="empty-results">Nenhuma oportunidade corresponde à busca.</div>}</div>
    <div className="opportunity-footer"><span><span className="live-dot" /> 8 vagas na sua região</span><button className="text-link show-small">Ver todas <ArrowRight size={15} /></button><span className="location-indicator"><MapPin size={13} /> São Paulo, SP <ChevronDown size={13} /></span></div>
  </section>
}

function WalletCard() {
  return <section className="wallet-card" id="wallet">
    <div className="wallet-heading"><div><div className="wallet-overline"><Shield size={13} /> AQUAPRO ID</div><h3>Carteira digital</h3></div><button className="wallet-menu" aria-label="Opções da carteira">···</button></div>
    <div className="wallet-person"><div className="wallet-avatar">VO</div><div><b>Você Silva</b><span>Membro profissional</span></div><Badge tone="mint">ATIVO</Badge></div>
    <div className="wallet-qualifications"><span>SVAA</span><span>GPP</span><span>INSTR</span><span className="wallet-state">SP</span></div>
    <div className="wallet-bottom"><div><span>ID DO MEMBRO</span><b>#BR-048219</b><span className="wallet-stars" aria-label="5 de 5 estrelas"><Star /><Star /><Star /><Star /><Star /></span></div><div className="qr-pattern" role="img" aria-label="Código visual de demonstração, não utilizável para verificação"><div className="qr-inner"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div></div></div>
    <div className="wallet-foot"><span><ShieldCheck size={13} /> Credencial demonstrativa</span><button aria-label="Compartilhar carteira"><ArrowRight size={15} /></button></div>
  </section>
}

function BadgesCard() {
  const badges = [
    { icon: ShieldCheck, title: 'Primeiros socorros', tone: 'badge-aqua', earned: true },
    { icon: Waves, title: 'Guardião das águas', tone: 'badge-blue', earned: true },
    { icon: Star, title: '7 dias ativos', tone: 'badge-gold', earned: true },
    { icon: Award, title: 'Mentor da rede', tone: 'badge-purple', earned: false },
  ]
  return <section className="card badges-card">
    <div className="card-heading compact-heading"><div><div className="section-kicker"><Award size={15} /> CONQUISTAS</div><h2>Insígnias</h2></div><button className="all-badges">Ver todas <ArrowRight size={14} /></button></div>
    <div className="badge-grid">{badges.map(({ icon: Icon, title, tone, earned }) => <div className={`earned-badge ${earned ? '' : 'badge-locked'}`} key={title}><div className={`badge-emblem ${tone}`}><Icon size={19} /></div><span>{title}</span></div>)}</div>
    <div className="badges-footer"><div className="badge-count"><Crown size={15} /><b>12</b><span>conquistas</span></div><span>de 100 disponíveis</span><div className="tiny-badge-progress"><i /></div></div>
  </section>
}

function ProfileCard() {
  return <section className="card profile-card">
    <div className="card-heading compact-heading"><div><div className="section-kicker"><UserRound size={15} /> SEU PERFIL</div><h2>Reputação</h2></div><button className="round-arrow" aria-label="Editar perfil"><ArrowRight size={16} /></button></div>
    <div className="reputation-row"><div className="reputation-score">4.9</div><div><div className="star-row" aria-label="4,9 de 5 estrelas"><Star /><Star /><Star /><Star /><Star /></div><span>Confiança da comunidade</span></div></div>
    <div className="reputation-bars"><div><span>Colaboração</span><div><i style={{ width: '92%' }} /></div><b>92</b></div><div><span>Presença</span><div><i style={{ width: '78%' }} /></div><b>78</b></div><div><span>Experiência</span><div><i style={{ width: '86%' }} /></div><b>86</b></div></div>
    <button className="profile-edit">Completar meu perfil <ArrowRight size={15} /></button>
  </section>
}

function Dashboard({ user }: { user: SessionUser }) {
  const [active, setActive] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)
  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive} open={menuOpen} close={() => setMenuOpen(false)} user={user} />
    <main className="main-area"><Header onMenu={() => setMenuOpen(true)} user={user} /><div className="dashboard-content">
      <Welcome name={firstName(user.name)} />
      <ProgressCard />
      <div className="primary-grid"><RankingCard /><div className="right-stack"><SupportCard /><MissionsCard /></div></div>
      <div className="secondary-grid"><OpportunityCard /><div className="right-stack"><WalletCard /><ProfileCard /><BadgesCard /></div></div>
      <footer className="page-footer"><span>© 2026 AquaPro Comunidade</span><span>Uma rede para proteger vidas. <ShieldCheck size={13} /></span><a href="#help">Privacidade e suporte</a></footer>
    </div></main>
  </div>
}

export default function GuardianDashboard({ user }: { user: SessionUser }) {
  return <Dashboard user={user} />
}
