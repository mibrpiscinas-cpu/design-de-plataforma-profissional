'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { completeDailyMission, completeQuiz } from '@/app/actions/progress'
import { signOut } from '@/lib/auth-client'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Award, Bell, BookOpen, BriefcaseBusiness,
  Check, ChevronDown, ChevronRight, CircleHelp, Clock3, Compass, Crown, Flame,
  HeartHandshake, Home, LogOut, MapPin, Menu, MessageCircle, Plus, Search, Shield,
  ShieldCheck, Sparkles, Star, Target, Trophy, UserRound, Users, Wallet,
  Waves, X, Zap,
} from 'lucide-react'

type Member = { name: string; handle: string; role: string; state: string; city: string; xp: string; initials: string; color: string }
type CompletedQuiz = { id: string; score: number }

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
  { label: 'Quizzes e missões', icon: BookOpen, id: 'quizzes' },
]
const stateNames = ['Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal', 'Espírito Santo', 'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul', 'Minas Gerais', 'Pará', 'Paraíba', 'Paraná', 'Pernambuco', 'Piauí', 'Rio de Janeiro', 'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia', 'Roraima', 'Santa Catarina', 'São Paulo', 'Sergipe', 'Tocantins']

function Badge({ children, tone = 'blue' }: { children: React.ReactNode; tone?: string }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

function Avatar({ member, size = 'normal' }: { member: Pick<Member, 'initials' | 'color'>; size?: 'normal' | 'small' | 'large' }) {
  return <div className={`avatar avatar-${member.color} avatar-${size}`} aria-hidden="true">{member.initials}</div>
}

function Sidebar({ active, setActive, open, close, missionCompleted, userName, initials }: { active: string; setActive: (id: string) => void; open: boolean; close: () => void; missionCompleted: boolean; userName: string; initials: string }) {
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
        {navItems.map(({ label, icon: Icon, id }) => <a key={id} href={`#${id}`} aria-label={label} onClick={() => { setActive(id); close() }} className={`nav-link ${active === id ? 'nav-active' : ''}`}>
          <Icon size={18} strokeWidth={1.9} /><span>{label}</span>{id === 'opportunities' && <span className="nav-count">8</span>}
        </a>)}
      </nav>
      <div className="side-label side-label-spaced">SUA JORNADA</div>
      <div className="journey-card">
        <div className="journey-icon"><Target size={17} /></div>
        <div><b>Missão diária</b><span>{missionCompleted ? '1 de 1 concluída' : '0 de 1 concluída'}</span></div>
        <ChevronRight size={15} className="journey-arrow" />
        <div className="mini-progress"><span style={{ width: missionCompleted ? '100%' : '0%' }} /></div>
      </div>
      <div className="sidebar-bottom">
        <div className="help-link"><CircleHelp size={17} /><span>Central de ajuda</span></div>
        <div className="sidebar-user"><div className="user-mini">{initials}</div><div className="user-mini-info"><b>{userName}</b><span>Conta individual</span></div><ChevronDown size={15} /></div>
      </div>
    </aside>
  </>
}

function Header({ onMenu, initials, onSignOut, signingOut, signOutError }: { onMenu: () => void; initials: string; onSignOut: () => void; signingOut: boolean; signOutError: string }) {
  return <header className="topbar">
    <button className="mobile-menu" aria-label="Abrir menu" onClick={onMenu}><Menu size={20} /></button>
    <div className="breadcrumb">Início <ChevronRight size={14} /> <b>Visão geral</b></div>
    <div className="top-actions">
      <div className="online-pill"><span /> Comunidade ativa</div>
      <button className="icon-button notification-button" aria-label="Notificações"><Bell size={18} /><i /></button>
      <button className="icon-button logout-button" type="button" aria-label={signingOut ? 'Saindo da conta' : 'Sair da conta'} title="Sair da conta" onClick={onSignOut} disabled={signingOut}><LogOut size={17} /></button>
      <div className="top-avatar">{initials}</div>
      {signOutError && <span className="progress-error" role="alert">{signOutError}</span>}
    </div>
  </header>
}

function Welcome({ name }: { name: string }) {
  return <section className="welcome-row" id="overview">
    <div><div className="eyebrow"><Sparkles size={14} /> QUARTA-FEIRA, 18 DE JUNHO</div><h1>Bom dia, {name} <span className="wave-hand">✦</span></h1><p>Seu próximo nível está mais perto do que você imagina.</p></div>
    <div className="welcome-streak"><div className="streak-icon"><Flame size={19} fill="currentColor" /></div><div><strong>7 dias</strong><span>de sequência</span></div><div className="streak-dots"><i /><i /><i /><i /><i /><i /><i className="dot-today" /></div></div>
  </section>
}

function ProgressCard({ xpTotal }: { xpTotal: number }) {
  const level = Math.floor(xpTotal / 1000) + 1
  const nextLevelXp = level * 1000
  const xpProgress = Math.floor((xpTotal % 1000) / 10)
  const xpRemaining = nextLevelXp - xpTotal
  const formattedXp = xpTotal.toLocaleString('pt-BR')
  return <section className="progress-card" id="profile">
    <div className="progress-glow" />
    <div className="progress-main">
      <div className="level-label"><span className="level-gem"><Zap size={13} fill="currentColor" /></span> SUA JORNADA</div>
      <div className="level-title"><h2>Nível {level}</h2><Badge tone={level >= 5 ? 'gold' : 'mint'}>{level >= 5 ? 'OURO' : 'EM PROGRESSO'}</Badge></div>
      <p className="progress-subtitle">Guardião em ascensão</p>
      <div className="xp-row"><span>{formattedXp} XP</span><span>Próximo nível <b>{nextLevelXp.toLocaleString('pt-BR')} XP</b></span></div>
      <div className="xp-bar" role="progressbar" aria-label="Progresso para o próximo nível" aria-valuenow={Math.round(xpProgress)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${xpProgress}%` }} /></div>
      <div className="xp-foot"><span>{xpRemaining.toLocaleString('pt-BR')} XP para o nível {level + 1}</span><span>{xpProgress}%</span></div>
    </div>
    <div className="progress-divider" />
    <div className="progress-stats">
      <div className="stat-cell"><div className="stat-icon mint"><Zap size={17} /></div><div><b>{formattedXp}</b><span>Pontos XP</span></div><ArrowUpRight size={14} className="stat-trend" /></div>
      <div className="stat-cell"><div className="stat-icon peach"><Flame size={17} /></div><div><b>7 dias</b><span>Sequência atual</span></div><ArrowUpRight size={14} className="stat-trend" /></div>
      <div className="stat-cell"><div className="stat-icon lilac"><Users size={17} /></div><div><b>128</b><span>Aliados</span></div><ArrowUpRight size={14} className="stat-trend" /></div>
    </div>
    <div className="progress-decoration"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit-core"><ShieldCheck size={34} /></div><div className="orbit-dot dot-one" /><div className="orbit-dot dot-two" /><div className="orbit-dot dot-three" /></div>
  </section>
}

function RankingCard({ xpTotal }: { xpTotal: number }) {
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
        <td><span className="qualifications">{member.role}</span></td><td><span className="state-chip">{member.state}</span></td><td className="xp-column"><b className="xp-value">{member.name === 'Você' ? xpTotal.toLocaleString('pt-BR') : member.xp}</b></td><td><button className="row-action" aria-label={`Ver perfil de ${member.name}`}><ArrowRight size={15} /></button></td>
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

type QuizQuestion = { prompt: string; options: string[]; correct: number }
type Quiz = { id: string; title: string; category: string; description: string; duration: string; questions: QuizQuestion[] }

const quizzes: Quiz[] = [
  {
    id: 'sv', title: 'Segurança e salvamento aquático', category: 'SVAA', description: 'Prevenção, reconhecimento de risco e resposta segura em ambientes aquáticos.', duration: '12 min',
    questions: [
      { prompt: 'Qual é a prioridade antes de iniciar qualquer ação de salvamento?', options: ['Entrar imediatamente na água', 'Avaliar riscos para a vítima e para quem presta ajuda', 'Pedir que alguém filme a ocorrência', 'Aguardar a vítima chegar à borda'], correct: 1 },
      { prompt: 'Ao perceber uma pessoa em dificuldade, qual ação é mais segura para quem não está treinado?', options: ['Nadar até ela sem equipamento', 'Tentar alcançá-la ou lançar um flutuador sem entrar na água', 'Mergulhar para segurá-la por trás', 'Pular na água com roupas'], correct: 1 },
      { prompt: 'Qual sinal pode indicar que alguém está se afogando?', options: ['Acenar calmamente por vários minutos', 'Manter-se na vertical e ter dificuldade para pedir ajuda', 'Bocejar perto da piscina', 'Sair da água rapidamente'], correct: 1 },
      { prompt: 'O que deve ser feito após retirar uma pessoa da água?', options: ['Presumir que está bem se estiver consciente', 'Acionar o serviço de emergência e avaliar a respiração', 'Oferecer comida imediatamente', 'Deixá-la sozinha para descansar'], correct: 1 },
      { prompt: 'Qual número atende emergências médicas no Brasil?', options: ['190', '192', '199', '156'], correct: 1 },
      { prompt: 'Por que é importante designar alguém para chamar ajuda?', options: ['Para evitar que todos abandonem a cena', 'Para garantir que o acionamento da emergência aconteça sem demora', 'Para substituir a avaliação da vítima', 'Para registrar o tempo de lazer'], correct: 1 },
      { prompt: 'Qual atitude ajuda a prevenir incidentes em áreas de banho?', options: ['Deixar o acesso sem supervisão', 'Manter supervisão ativa e regras visíveis', 'Permitir corridas na borda', 'Retirar os equipamentos de resgate'], correct: 1 },
      { prompt: 'Em uma ocorrência, por que não se deve colocar o socorrista em risco desnecessário?', options: ['Porque pode criar uma segunda vítima', 'Porque atrasa a contagem de pessoas', 'Porque equipamentos não são úteis', 'Porque a vítima sempre consegue sair sozinha'], correct: 0 },
      { prompt: 'Qual é uma forma de pedir ajuda de maneira clara?', options: ['Falar com todos ao mesmo tempo', 'Apontar uma pessoa e atribuir uma tarefa específica', 'Esperar que alguém perceba', 'Sair do local sem avisar'], correct: 1 },
      { prompt: 'O que fazer se a pessoa não responde e não respira normalmente?', options: ['Acionar emergência e iniciar os cuidados para os quais você tem treinamento', 'Oferecer água', 'Colocá-la sentada e aguardar', 'Levá-la para casa'], correct: 0 },
      { prompt: 'Qual equipamento pode ajudar em um resgate sem entrada na água?', options: ['Objeto flutuante apropriado e acessível', 'Toalha molhada', 'Óculos de natação', 'Apito guardado em local distante'], correct: 0 },
      { prompt: 'Qual comportamento é mais adequado em uma borda molhada?', options: ['Correr para chegar primeiro', 'Caminhar com atenção e manter a área desobstruída', 'Empurrar para abrir caminho', 'Brincar de mergulho'], correct: 1 },
      { prompt: 'O que significa prevenção ativa?', options: ['Observar o ambiente, antecipar riscos e agir antes do incidente', 'Agir somente após um acidente', 'Confiar apenas em placas', 'Delegar a segurança aos banhistas'], correct: 0 },
      { prompt: 'Qual informação é útil ao acionar o serviço de emergência?', options: ['Local exato, situação e número de pessoas envolvidas', 'Apenas o nome do local', 'A opinião de quem está filmando', 'A previsão do tempo da semana'], correct: 0 },
      { prompt: 'Quando usar um equipamento de resgate?', options: ['Quando apropriado e conforme o treinamento recebido', 'Somente para demonstrações', 'Sem verificar suas condições', 'Como substituto da supervisão'], correct: 0 },
      { prompt: 'Por que manter rotas de acesso livres?', options: ['Para facilitar a chegada da equipe de emergência', 'Para guardar mais objetos na passagem', 'Para separar os banhistas', 'Para impedir a saída da área'], correct: 0 },
      { prompt: 'O que fazer se não tiver treinamento para uma técnica de atendimento?', options: ['Improvisar uma técnica avançada', 'Acionar ajuda e seguir orientações do atendente de emergência', 'Não fazer nada e sair', 'Mover a pessoa repetidamente'], correct: 1 },
      { prompt: 'Qual opção descreve melhor supervisão eficaz?', options: ['Atenção contínua, posicionamento adequado e conhecimento da área', 'Olhar o celular entre observações', 'Confiar que outros profissionais estão olhando', 'Observar apenas quando há muito movimento'], correct: 0 },
      { prompt: 'Por que registrar uma ocorrência depois que ela estiver controlada?', options: ['Para apoiar a comunicação e a revisão dos procedimentos', 'Para substituir o atendimento médico', 'Para divulgar dados pessoais', 'Para evitar manutenção dos equipamentos'], correct: 0 },
      { prompt: 'O que fazer quando uma área ou equipamento apresenta risco?', options: ['Interditar ou sinalizar conforme o protocolo e comunicar a equipe', 'Continuar usando até o fim do turno', 'Cobrir o problema sem avisar', 'Pedir aos usuários que tenham cuidado'], correct: 0 },
    ],
  },
  {
    id: 'gpp', title: 'Prevenção e gestão de piscinas', category: 'GPP', description: 'Rotinas, inspeção e boas práticas para uma operação mais segura.', duration: '10 min',
    questions: [
      { prompt: 'Qual deve ser o primeiro passo em uma inspeção de abertura?', options: ['Verificar a área, os acessos e os equipamentos de segurança', 'Ligar música ambiente', 'Abrir todas as áreas sem observação', 'Guardar os registros do turno anterior'], correct: 0 },
      { prompt: 'Como agir ao identificar um piso escorregadio?', options: ['Sinalizar e corrigir o risco conforme o procedimento', 'Esperar alguém cair', 'Cobrir com uma toalha sem avisar', 'Aumentar o fluxo de pessoas'], correct: 0 },
      { prompt: 'Por que conferir os equipamentos de emergência regularmente?', options: ['Para confirmar que estão acessíveis e em condição de uso', 'Para reduzir a quantidade disponível', 'Para evitar treinamentos', 'Para usá-los como decoração'], correct: 0 },
      { prompt: 'Qual é uma boa prática de comunicação de equipe?', options: ['Passagem de turno com informações claras e relevantes', 'Compartilhar apenas por mensagens informais', 'Evitar mencionar problemas', 'Deixar instruções sem responsável'], correct: 0 },
      { prompt: 'O que uma placa de profundidade deve oferecer?', options: ['Informação visível e coerente com o local', 'Um desenho decorativo', 'Apenas a marca da piscina', 'Orientações difíceis de ler'], correct: 0 },
      { prompt: 'O que fazer ao encontrar uma grade de ralo danificada?', options: ['Restringir o acesso e reportar imediatamente', 'Permitir o uso com supervisão distante', 'Retirar a grade e seguir a operação', 'Aguardar a próxima inspeção mensal'], correct: 0 },
      { prompt: 'Qual é o objetivo de um plano de emergência?', options: ['Definir papéis, comunicação e ações a seguir', 'Substituir profissionais treinados', 'Evitar qualquer registro', 'Garantir que nunca haja incidentes'], correct: 0 },
      { prompt: 'Como deve ser feito o controle de acesso à área aquática?', options: ['Conforme regras locais, sinalização e capacidade definida', 'Sem limite em horários movimentados', 'Somente por observação informal', 'Deixando entradas de serviço abertas'], correct: 0 },
      { prompt: 'Qual cuidado se aplica a produtos de tratamento da água?', options: ['Seguir rótulos, fichas de segurança e procedimentos aplicáveis', 'Misturar produtos para ganhar tempo', 'Armazenar sem identificação', 'Deixar embalagens ao alcance do público'], correct: 0 },
      { prompt: 'O que ajuda a manter registros operacionais úteis?', options: ['Anotar medições, inspeções e ações com data e responsável', 'Registrar apenas os resultados ideais', 'Deixar campos em branco', 'Apagar resultados antigos sem critério'], correct: 0 },
      { prompt: 'Qual é uma medida para reduzir riscos em dias de alta lotação?', options: ['Adequar a supervisão e controlar a ocupação', 'Fechar as rotas de circulação', 'Retirar a sinalização', 'Ignorar o plano de operação'], correct: 0 },
      { prompt: 'Por que separar produtos químicos de áreas públicas?', options: ['Para reduzir exposição e acesso indevido', 'Para facilitar o acesso de visitantes', 'Para evitar inventário', 'Para acelerar a evaporação'], correct: 0 },
      { prompt: 'O que fazer se uma medição estiver fora do padrão estabelecido?', options: ['Seguir o procedimento corretivo e registrar a ação', 'Alterar o registro para o valor esperado', 'Manter a operação sem comunicar', 'Descartar o instrumento'], correct: 0 },
      { prompt: 'Como prevenir quedas ao redor da piscina?', options: ['Manter superfícies e passagens cuidadas e sinalizadas', 'Incentivar corridas', 'Deixar objetos no caminho', 'Reduzir a iluminação'], correct: 0 },
      { prompt: 'O que deve acontecer antes de reabrir uma área interditada?', options: ['Confirmar que o risco foi corrigido e liberar conforme protocolo', 'Remover a placa sem inspeção', 'Esperar os usuários testarem', 'Reabrir por pressão do público'], correct: 0 },
      { prompt: 'Qual é uma responsabilidade da liderança operacional?', options: ['Garantir procedimentos compreendidos e recursos disponíveis', 'Evitar reuniões de segurança', 'Deixar tarefas sem atribuição', 'Impedir que a equipe reporte riscos'], correct: 0 },
      { prompt: 'Qual comunicação é mais acessível para orientar usuários?', options: ['Instruções simples, legíveis e posicionadas no local adequado', 'Texto pequeno e técnico', 'Avisos somente verbais', 'Mensagens contraditórias'], correct: 0 },
      { prompt: 'O que fazer quando um equipamento está fora de serviço?', options: ['Identificar, retirar de uso e informar a manutenção', 'Deixar no local sem aviso', 'Pedir para usuários tentarem', 'Usar até quebrar completamente'], correct: 0 },
      { prompt: 'Para que serve uma revisão após um incidente?', options: ['Aprender e melhorar medidas preventivas', 'Encontrar culpados sem analisar fatos', 'Encerrar registros rapidamente', 'Evitar mudanças nos procedimentos'], correct: 0 },
      { prompt: 'Qual princípio deve orientar a rotina de segurança?', options: ['Prevenir, comunicar e revisar continuamente', 'Agir apenas quando solicitado', 'Priorizar velocidade sobre segurança', 'Confiar exclusivamente em equipamentos'], correct: 0 },
    ],
  },
  {
    id: 'instr', title: 'Ensino e comunicação aquática', category: 'INSTR', description: 'Didática, progressão de aprendizagem e comunicação inclusiva.', duration: '11 min',
    questions: [
      { prompt: 'Como iniciar uma atividade com um grupo novo?', options: ['Explicar objetivos, regras e limites da área', 'Começar sem instruções', 'Separar participantes por aparência', 'Fazer todos entrarem de uma vez'], correct: 0 },
      { prompt: 'O que caracteriza uma progressão de aprendizagem adequada?', options: ['Avançar gradualmente conforme a resposta e segurança do aluno', 'Começar pela tarefa mais complexa', 'Usar o mesmo ritmo para todos', 'Ignorar dificuldades iniciais'], correct: 0 },
      { prompt: 'Como oferecer feedback construtivo?', options: ['Ser específico, respeitoso e indicar um próximo passo', 'Focar em comparar alunos', 'Usar comentários vagos', 'Corrigir em tom humilhante'], correct: 0 },
      { prompt: 'Qual prática favorece inclusão nas aulas?', options: ['Adaptar instruções e atividades às necessidades individuais', 'Pressupor que todos aprendem do mesmo jeito', 'Excluir quem precisa de adaptação', 'Evitar confirmar compreensão'], correct: 0 },
      { prompt: 'Como verificar se uma instrução foi compreendida?', options: ['Pedir ao aluno que demonstre ou explique a tarefa', 'Repetir mais alto sem observar', 'Perguntar apenas se está tudo bem', 'Seguir sem checagem'], correct: 0 },
      { prompt: 'Qual é um bom uso de demonstração prática?', options: ['Mostrar a habilidade em partes visíveis e seguras', 'Demonstrar de costas para o grupo', 'Substituir toda a explicação', 'Fazer a tarefa sem considerar a turma'], correct: 0 },
      { prompt: 'Como manter a supervisão durante uma aula?', options: ['Posicionar-se para observar o grupo e os riscos da área', 'Ficar de costas para responder mensagens', 'Delegar toda a atenção aos alunos', 'Observar somente quem já sabe nadar'], correct: 0 },
      { prompt: 'Por que combinar um sinal de parada com a turma?', options: ['Para interromper a atividade de forma rápida e clara', 'Para substituir todas as regras', 'Para permitir brincadeiras perigosas', 'Para reduzir a comunicação'], correct: 0 },
      { prompt: 'Qual resposta é adequada quando um aluno demonstra medo?', options: ['Ouvir, acolher e ajustar a atividade sem pressionar', 'Obrigá-lo a participar', 'Ignorar o sinal de desconforto', 'Fazer brincadeiras sobre o medo'], correct: 0 },
      { prompt: 'O que ajuda a manter uma aula organizada?', options: ['Objetivos claros, transições combinadas e materiais prontos', 'Mudar regras sem comunicar', 'Distribuir equipamentos durante a instrução', 'Deixar o grupo sem orientação'], correct: 0 },
      { prompt: 'Como uma instrução deve ser apresentada para iniciantes?', options: ['Com linguagem clara, poucos passos e demonstração quando útil', 'Com termos técnicos sem explicação', 'Com muitas tarefas ao mesmo tempo', 'Somente por escrito à distância'], correct: 0 },
      { prompt: 'Qual é uma forma de respeitar diferentes ritmos?', options: ['Oferecer variações seguras e metas graduais', 'Exigir o mesmo resultado imediato', 'Acelerar quem tem dificuldade', 'Retirar pausas'], correct: 0 },
      { prompt: 'O que fazer se um aluno não se sente seguro para uma atividade?', options: ['Oferecer uma alternativa adequada e conversar sobre o próximo passo', 'Forçá-lo para não atrasar a turma', 'Deixá-lo sozinho na água', 'Ignorar sua preocupação'], correct: 0 },
      { prompt: 'Como promover participação equilibrada?', options: ['Distribuir oportunidades de prática e atenção entre os alunos', 'Deixar sempre os mesmos responderem', 'Fazer comparações públicas', 'Evitar perguntas'], correct: 0 },
      { prompt: 'Por que planejar adaptações antes da aula?', options: ['Para responder melhor às necessidades sem improviso arriscado', 'Para eliminar objetivos de aprendizagem', 'Para garantir que todos façam a mesma tarefa', 'Para reduzir a comunicação com a equipe'], correct: 0 },
      { prompt: 'O que fazer ao notar fadiga ou desconforto em um aluno?', options: ['Interromper ou adaptar a atividade e avaliar a situação', 'Incentivar a continuar a qualquer custo', 'Afastar-se para buscar materiais', 'Aumentar a intensidade'], correct: 0 },
      { prompt: 'Qual é um princípio de comunicação respeitosa?', options: ['Usar o nome e a linguagem preferidos pela pessoa quando conhecidos', 'Fazer suposições sobre capacidades', 'Usar apelidos sem consentimento', 'Falar apenas com acompanhantes'], correct: 0 },
      { prompt: 'Como avaliar o progresso do aluno?', options: ['Observar critérios claros ao longo do tempo', 'Usar somente comparação entre colegas', 'Avaliar uma única tentativa', 'Considerar apenas velocidade'], correct: 0 },
      { prompt: 'O que deve incluir uma orientação de segurança no início?', options: ['Limites da atividade, sinais e como pedir ajuda', 'Apenas o nome do exercício', 'Promessas de que nada dará errado', 'Regras diferentes para cada pessoa'], correct: 0 },
      { prompt: 'Qual atitude apoia uma cultura de aprendizagem?', options: ['Tratar erros como informação e incentivar perguntas', 'Punir toda tentativa incorreta', 'Desencorajar dúvidas', 'Evitar reconhecer esforço'], correct: 0 },
    ],
  },
]

function MissionsCard({ completed, pending, error, onComplete }: { completed: boolean; pending: boolean; error: string; onComplete: () => void }) {
  return <section className="card missions-card" id="missions">
    <div className="card-heading compact-heading"><div><div className="section-kicker"><Target size={15} /> SUA JORNADA</div><h2>Missão do dia</h2></div><a className="round-arrow" href="#quizzes" aria-label="Ver quizzes e missões"><ArrowRight size={16} /></a></div>
    <div className="mission-list">
      <div className="mission-item"><div className={completed ? 'mission-check' : 'mission-pending'}>{completed ? <Check size={16} /> : <MessageCircle size={16} />}</div><div className="mission-copy"><b>Compartilhe conhecimento</b><span>{completed ? 'Concluída hoje' : 'Interaja na comunidade'}</span></div>{completed ? <Badge tone="mint">Concluída</Badge> : <button className="mission-claim" onClick={onComplete} disabled={pending}>{pending ? 'Salvando…' : 'Concluir · +40 XP'}</button>}</div>
    </div>
    <div className="mission-bottom"><span>{completed ? '1 de 1 concluída' : '0 de 1 concluída'}</span><div className="mission-progress"><span style={{ width: completed ? '100%' : '0%' }} /></div></div>
    {error && <p className="progress-error" role="alert">{error}</p>}
  </section>
}

function QuizzesSection({ initialCompletedQuizzes, onProgressChange }: { initialCompletedQuizzes: CompletedQuiz[]; onProgressChange: (xpTotal: number) => void }) {
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [result, setResult] = useState<{ score: number; earnedXp: number; alreadyCompleted: boolean } | null>(null)
  const [completedIds, setCompletedIds] = useState<string[]>(() => initialCompletedQuizzes.map((quiz) => quiz.id))
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const activeQuiz = quizzes.find((quiz) => quiz.id === activeQuizId)

  function startQuiz(quizId: string) {
    setActiveQuizId(quizId)
    setQuestionIndex(0)
    setSelectedOption(null)
    setAnswers([])
    setResult(null)
    setError('')
  }

  async function answerNext() {
    if (!activeQuiz || selectedOption === null || pending) return
    const nextAnswers = [...answers, selectedOption]
    if (questionIndex === activeQuiz.questions.length - 1) {
      setPending(true)
      setError('')
      try {
        const saved = await completeQuiz(activeQuiz.id, nextAnswers)
        setResult({ score: saved.score, earnedXp: saved.earnedXp, alreadyCompleted: saved.alreadyCompleted })
        setCompletedIds((ids) => ids.includes(activeQuiz.id) ? ids : [...ids, activeQuiz.id])
        onProgressChange(saved.xpTotal)
      } catch {
        setError('Não foi possível salvar seu resultado. Tente novamente.')
      } finally {
        setPending(false)
      }
      return
    }
    setAnswers(nextAnswers)
    setQuestionIndex((index) => index + 1)
    setSelectedOption(null)
  }

  return <section className="quizzes-section" id="quizzes">
    <div className="quiz-section-heading"><div><div className="section-kicker"><BookOpen size={15} /> APRENDA E EVOLUA</div><h2>Quizzes e missões</h2><p>Pratique conhecimentos da área e ganhe XP ao concluir cada desafio.</p></div><div className="quiz-xp-note"><Zap size={15} /> Até 100 XP por quiz</div></div>
    <div className="quiz-grid">{quizzes.map((quiz, index) => <article className="card quiz-card" key={quiz.id}>
      <div className={`quiz-emblem quiz-emblem-${index}`}><BookOpen size={20} /></div><div className="quiz-card-top"><Badge tone={index === 0 ? 'coral' : index === 1 ? 'blue' : 'mint'}>{quiz.category}</Badge>{completedIds.includes(quiz.id) && <span className="quiz-completed"><Check size={13} /> Feito</span>}</div>
      <h3>{quiz.title}</h3><p>{quiz.description}</p><div className="quiz-meta"><span><BookOpen size={13} /> 20 perguntas</span><span><Clock3 size={13} /> {quiz.duration}</span></div>
      <button className="quiz-start" onClick={() => startQuiz(quiz.id)}>{completedIds.includes(quiz.id) ? 'Refazer quiz' : 'Iniciar quiz'} <ArrowRight size={15} /></button>
    </article>)}</div>
    {activeQuiz && <div className="quiz-session" aria-live="polite">
      <div className="quiz-session-heading"><div><div className="section-kicker">{activeQuiz.category} · {result === null ? `PERGUNTA ${questionIndex + 1} DE ${activeQuiz.questions.length}` : 'RESULTADO'}</div><h3>{result === null ? activeQuiz.title : 'Quiz concluído'}</h3></div><button className="quiz-close" onClick={() => setActiveQuizId(null)} aria-label="Fechar quiz"><X size={18} /></button></div>
      {result === null ? <>
        <div className="quiz-progress" role="progressbar" aria-label="Progresso do quiz" aria-valuenow={questionIndex + 1} aria-valuemin={0} aria-valuemax={activeQuiz.questions.length}><span style={{ width: `${((questionIndex + 1) / activeQuiz.questions.length) * 100}%` }} /></div>
        <h4 className="quiz-question">{activeQuiz.questions[questionIndex].prompt}</h4>
        <div className="quiz-options">{activeQuiz.questions[questionIndex].options.map((option, index) => <button key={option} className={`quiz-option ${selectedOption === index ? 'quiz-option-selected' : ''}`} aria-pressed={selectedOption === index} onClick={() => setSelectedOption(index)}><span className="quiz-option-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span></button>)}</div>
        <div className="quiz-session-footer"><span>Uma resposta por pergunta</span><button className="quiz-start" disabled={selectedOption === null || pending} onClick={answerNext}>{pending ? 'Salvando…' : questionIndex === activeQuiz.questions.length - 1 ? 'Finalizar quiz' : 'Próxima pergunta'} <ArrowRight size={15} /></button></div>
        {error && <p className="progress-error" role="alert">{error}</p>}
      </> : <div className="quiz-result"><div className="quiz-result-icon"><Trophy size={26} /></div><h4>{result.score} de {activeQuiz.questions.length} respostas corretas</h4><p>{result.alreadyCompleted ? 'Este resultado já estava salvo na sua conta.' : `Você ganhou ${result.earnedXp} XP na sua conta.`}</p><button className="quiz-start" onClick={() => setActiveQuizId(null)}>Voltar aos quizzes <ArrowRight size={15} /></button></div>}
    </div>}
    <div className="quiz-demo-note">Seu XP e seus resultados ficam salvos no seu perfil individual.</div>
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

function WalletCard({ userName, initials }: { userName: string; initials: string }) {
  return <section className="wallet-card" id="wallet">
    <div className="wallet-heading"><div><div className="wallet-overline"><Shield size={13} /> AQUAPRO ID</div><h3>Carteira digital</h3></div><button className="wallet-menu" aria-label="Opções da carteira">···</button></div>
    <div className="wallet-person"><div className="wallet-avatar">{initials}</div><div><b>{userName}</b><span>Membro profissional</span></div><Badge tone="mint">ATIVO</Badge></div>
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

type GuardianDashboardProps = {
  userName: string
  initialXp: number
  initialMissionCompleted: boolean
  initialCompletedQuizzes: CompletedQuiz[]
}

function Dashboard({ userName, initialXp, initialMissionCompleted, initialCompletedQuizzes }: GuardianDashboardProps) {
  const router = useRouter()
  const [active, setActive] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [missionCompleted, setMissionCompleted] = useState(initialMissionCompleted)
  const [missionPending, setMissionPending] = useState(false)
  const [missionError, setMissionError] = useState('')
  const [xpTotal, setXpTotal] = useState(initialXp)
  const [signingOut, setSigningOut] = useState(false)
  const [signOutError, setSignOutError] = useState('')
  const initials = userName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()

  async function handleMissionComplete() {
    if (missionPending || missionCompleted) return
    setMissionPending(true)
    setMissionError('')
    try {
      const progress = await completeDailyMission()
      setMissionCompleted(progress.missionCompleted)
      setXpTotal(progress.xpTotal)
    } catch {
      setMissionError('Não foi possível salvar sua missão. Tente novamente.')
    } finally {
      setMissionPending(false)
    }
  }

  async function handleSignOut() {
    if (signingOut) return
    setSigningOut(true)
    setSignOutError('')
    try {
      const result = await signOut()
      if (result.error) {
        setSignOutError('Não foi possível sair da conta. Tente novamente.')
        return
      }
      router.replace('/sign-in')
      router.refresh()
    } catch {
      setSignOutError('Não foi possível sair da conta. Tente novamente.')
    } finally {
      setSigningOut(false)
    }
  }

  return <div className="app-shell">
    <Sidebar active={active} setActive={setActive} open={menuOpen} close={() => setMenuOpen(false)} missionCompleted={missionCompleted} userName={userName} initials={initials} />
    <main className="main-area"><Header onMenu={() => setMenuOpen(true)} initials={initials} onSignOut={handleSignOut} signingOut={signingOut} signOutError={signOutError} /><div className="dashboard-content">
      <Welcome name={userName.trim().split(/\s+/)[0] || 'Você'} />
      <ProgressCard xpTotal={xpTotal} />
      <div className="primary-grid"><RankingCard xpTotal={xpTotal} /><div className="right-stack"><SupportCard /><MissionsCard completed={missionCompleted} pending={missionPending} error={missionError} onComplete={handleMissionComplete} /></div></div>
      <div className="secondary-grid"><OpportunityCard /><div className="right-stack"><WalletCard userName={userName} initials={initials} /><ProfileCard /><BadgesCard /></div></div>
      <QuizzesSection initialCompletedQuizzes={initialCompletedQuizzes} onProgressChange={setXpTotal} />
      <footer className="page-footer"><span>© 2026 AquaPro Comunidade</span><span>Uma rede para proteger vidas. <ShieldCheck size={13} /></span><a href="#help">Privacidade e suporte</a></footer>
    </div></main>
  </div>
}

export default function GuardianDashboard(props: GuardianDashboardProps) {
  return <Dashboard {...props} />
}
