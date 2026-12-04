export type BadgeKind = 'identidade' | 'certificado' | 'referencias'
export type SpecialtyIcon = 'medical' | 'food' | 'art' | 'baby' | 'smoke-free' | 'book' | 'music' | 'moon'
export type SpecialtyTone = 'primary' | 'secondary' | 'tertiary' | 'outline'
export type DayStatus = 'full' | 'morning' | 'afternoon' | 'busy' | 'free'

export type Review = {
  id: string
  author: string
  initial: string
  context: string
  rating: number
  text: string
  date: string
  dateLabel: string
}

export type Nanny = {
  id: string
  name: string
  firstName: string
  age: number
  photo: string
  photoAlt: string
  city: string
  region: string
  neighborhood: string
  distanceKm: number
  rate: number
  rating: number
  reviewsCount: number
  experienceYears: number
  headline: string
  availableToday: boolean
  availabilityLabel: string
  filters: FilterKey[]
  badges: BadgeKind[]
  bio: string
  formation: string
  experienceLabel: string
  certificateText: string
  referencesText: string
  specialties: { label: string; icon: SpecialtyIcon; tone: SpecialtyTone }[]
  availabilityTag: string
  week: { day: string; status: DayStatus }[]
  periodText: string
  schedule: { day: string; slots: string }[]
  reviews: Review[]
}

export type FilterKey = 'hoje' | 'experientes' | 'socorros' | 'educacao' | 'bercario'

export const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'hoje', label: 'Disponíveis hoje' },
  { key: 'experientes', label: 'Experientes (5+ anos)' },
  { key: 'socorros', label: 'Primeiros socorros' },
  { key: 'educacao', label: 'Educação infantil' },
  { key: 'bercario', label: 'Berçário (0 a 2 anos)' },
]

export const BADGES: Record<BadgeKind, { title: string; short: string }> = {
  identidade: { title: 'Identidade Verificada', short: 'Identidade Verificada' },
  certificado: { title: 'Certificado Conferido', short: 'Certificado Conferido' },
  referencias: { title: 'Referências Auditadas', short: 'Referências Auditadas' },
}

const fullWeek = (busy: string[], free: string[] = []): Nanny['week'] =>
  ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((day) => ({
    day,
    status: busy.includes(day) ? 'busy' : free.includes(day) ? 'free' : 'full',
  }))

export const NANNIES: Nanny[] = [
  {
    id: 'camila-duarte',
    name: 'Camila Duarte',
    firstName: 'Camila',
    age: 29,
    photo: '/images/camila.jpg',
    photoAlt: 'Camila Duarte sorrindo calorosamente em ambiente acolhedor e iluminado',
    city: 'São Paulo, SP',
    region: 'Jardins / Pinheiros',
    neighborhood: 'Pinheiros',
    distanceKm: 1.2,
    rate: 45,
    rating: 4.98,
    reviewsCount: 42,
    experienceYears: 6,
    headline: 'Pedagoga',
    availableToday: true,
    availabilityLabel: 'Disponível este mês',
    filters: ['hoje', 'experientes', 'socorros', 'educacao', 'bercario'],
    badges: ['identidade', 'certificado', 'referencias'],
    bio: 'Sou formada em Pedagogia com especialização em desenvolvimento na primeira infância. Atuo como cuidadora há 6 anos, com amorosidade, escuta atenta e atividades lúdicas sem telas.',
    formation: 'Pedagogia USP',
    experienceLabel: '6 anos comprovados',
    certificateText: 'Diploma de Pedagogia validado e certificação ativa de Primeiros Socorros.',
    referencesText: '3 famílias paulistanas contatadas diretamente por áudio pela equipe Ninho.',
    specialties: [
      { label: 'Primeiros Socorros Cruz Vermelha', icon: 'medical', tone: 'tertiary' },
      { label: 'Introdução Alimentar', icon: 'food', tone: 'secondary' },
      { label: 'Brincadeiras Criativas', icon: 'art', tone: 'primary' },
      { label: 'Cuidados com Recém-nascidos', icon: 'baby', tone: 'tertiary' },
      { label: 'Não fumante', icon: 'smoke-free', tone: 'outline' },
    ],
    availabilityTag: 'Período Integral',
    week: fullWeek(['Qua'], ['Sáb', 'Dom']),
    periodText: 'Manhã (08h–12h) e Tarde (13h–18h)',
    schedule: [
      { day: 'Segunda', slots: '08h–12h · 13h–18h' },
      { day: 'Terça', slots: '08h–12h · 13h–18h' },
      { day: 'Quarta', slots: 'Ocupada (família fixa)' },
      { day: 'Quinta', slots: '08h–12h · 13h–18h' },
      { day: 'Sexta', slots: '08h–12h · 13h–18h' },
      { day: 'Fim de semana', slots: 'Sob consulta' },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Mariana B.',
        initial: 'M',
        context: 'Mãe do Theo (1 ano e meio) • Pinheiros',
        rating: 5,
        text: 'A Camila foi um verdadeiro refúgio para o nosso lar durante o meu retorno ao trabalho presencial. O Theo se adaptou a ela no primeiro minuto. Ela tem uma serenidade ímpar, canta, lê livros infantis e envia relatórios fotográficos afetuosos ao longo do dia. Confiamos de olhos fechados.',
        date: '2025-02',
        dateLabel: 'Fevereiro de 2025',
      },
      {
        id: 'r2',
        author: 'Larissa M.',
        initial: 'L',
        context: 'Mãe do Theo (1 ano e 3 meses) • Jardins',
        rating: 5,
        text: 'A Camila foi uma bênção na nossa rotina. Super atenta, respeitou cada detalhe da introdução alimentar e nos passou uma tranquilidade imensa desde o primeiro minuto.',
        date: '2025-01',
        dateLabel: 'Janeiro de 2025',
      },
      {
        id: 'r3',
        author: 'Fernanda e Paulo',
        initial: 'F',
        context: 'Pais da Alice (3 anos) • Pinheiros',
        rating: 5,
        text: 'Pontual, carinhosa e muito criativa. A Alice pede pela Camila todos os dias e voltou a dormir no horário certinho.',
        date: '2024-11',
        dateLabel: 'Novembro de 2024',
      },
    ],
  },
  {
    id: 'juliana-santos',
    name: 'Juliana Santos',
    firstName: 'Juliana',
    age: 34,
    photo: '/images/juliana.jpg',
    photoAlt: 'Juliana Santos sorrindo, com blusa em tom terracota, em casa iluminada',
    city: 'São Paulo, SP',
    region: 'Vila Madalena',
    neighborhood: 'Vila Madalena',
    distanceKm: 2.4,
    rate: 50,
    rating: 5.0,
    reviewsCount: 58,
    experienceYears: 8,
    headline: 'Especialista em bebês',
    availableToday: false,
    availabilityLabel: 'Agenda a partir da próxima semana',
    filters: ['experientes', 'bercario', 'socorros'],
    badges: ['identidade', 'referencias'],
    bio: 'Trabalho há 8 anos exclusivamente com bebês de 0 a 2 anos. Acredito em rotina previsível, colo com respeito e muita comunicação com a família.',
    formation: 'Técnica em Enfermagem',
    experienceLabel: '8 anos comprovados',
    certificateText: 'Curso técnico em Enfermagem validado e formação em sono infantil.',
    referencesText: '4 famílias contatadas diretamente pela equipe Ninho.',
    specialties: [
      { label: 'Cuidados com Recém-nascidos', icon: 'baby', tone: 'tertiary' },
      { label: 'Rotina de Sono', icon: 'moon', tone: 'primary' },
      { label: 'Primeiros Socorros', icon: 'medical', tone: 'tertiary' },
      { label: 'Não fumante', icon: 'smoke-free', tone: 'outline' },
    ],
    availabilityTag: 'Meio período',
    week: [
      { day: 'Seg', status: 'morning' },
      { day: 'Ter', status: 'morning' },
      { day: 'Qua', status: 'morning' },
      { day: 'Qui', status: 'busy' },
      { day: 'Sex', status: 'morning' },
      { day: 'Sáb', status: 'free' },
      { day: 'Dom', status: 'free' },
    ],
    periodText: 'Manhã (07h–13h)',
    schedule: [
      { day: 'Seg, Ter, Qua, Sex', slots: '07h–13h' },
      { day: 'Quinta', slots: 'Ocupada' },
      { day: 'Fim de semana', slots: 'Não atende' },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Rodrigo e Sofia',
        initial: 'R',
        context: 'Pais da Clara (6 meses) • Vila Madalena',
        rating: 5,
        text: 'A Juliana tem uma calma extraordinária com recém-nascidos. Dá pra sentir a experiência e vocação genuína pelo cuidado.',
        date: '2025-03',
        dateLabel: 'Março de 2025',
      },
      {
        id: 'r2',
        author: 'Carolina T.',
        initial: 'C',
        context: 'Mãe do Bento (4 meses) • Perdizes',
        rating: 5,
        text: 'Nos ajudou a criar uma rotina de sono em poucas semanas. Profissional, gentil e sempre disponível para tirar dúvidas.',
        date: '2025-01',
        dateLabel: 'Janeiro de 2025',
      },
    ],
  },
  {
    id: 'beatriz-lima',
    name: 'Beatriz Lima',
    firstName: 'Beatriz',
    age: 26,
    photo: '/images/beatriz.jpg',
    photoAlt: 'Beatriz Lima sorrindo em sala de brincar com brinquedos de madeira',
    city: 'São Paulo, SP',
    region: 'Pinheiros',
    neighborhood: 'Pinheiros',
    distanceKm: 0.8,
    rate: 38,
    rating: 4.9,
    reviewsCount: 21,
    experienceYears: 3,
    headline: 'Educadora infantil',
    availableToday: true,
    availabilityLabel: 'Disponível hoje',
    filters: ['hoje', 'educacao'],
    badges: ['identidade', 'certificado'],
    bio: 'Sou educadora infantil e adoro transformar a rotina em brincadeira. Trabalho com música, contação de histórias e atividades ao ar livre.',
    formation: 'Pedagogia Mackenzie',
    experienceLabel: '3 anos comprovados',
    certificateText: 'Diploma de Pedagogia validado.',
    referencesText: '2 famílias contatadas pela equipe Ninho.',
    specialties: [
      { label: 'Musicalização', icon: 'music', tone: 'primary' },
      { label: 'Contação de Histórias', icon: 'book', tone: 'secondary' },
      { label: 'Brincadeiras Criativas', icon: 'art', tone: 'primary' },
      { label: 'Não fumante', icon: 'smoke-free', tone: 'outline' },
    ],
    availabilityTag: 'Tardes',
    week: [
      { day: 'Seg', status: 'afternoon' },
      { day: 'Ter', status: 'afternoon' },
      { day: 'Qua', status: 'afternoon' },
      { day: 'Qui', status: 'afternoon' },
      { day: 'Sex', status: 'afternoon' },
      { day: 'Sáb', status: 'full' },
      { day: 'Dom', status: 'free' },
    ],
    periodText: 'Tarde (13h–19h) e sábados integral',
    schedule: [
      { day: 'Segunda a sexta', slots: '13h–19h' },
      { day: 'Sábado', slots: '08h–18h' },
      { day: 'Domingo', slots: 'Não atende' },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Patrícia L.',
        initial: 'P',
        context: 'Mãe da Lis (4 anos) • Pinheiros',
        rating: 5,
        text: 'A Bia é pura energia boa. A Lis aprendeu várias músicas novas e vive pedindo as histórias dela.',
        date: '2025-02',
        dateLabel: 'Fevereiro de 2025',
      },
    ],
  },
  {
    id: 'renata-oliveira',
    name: 'Renata Oliveira',
    firstName: 'Renata',
    age: 42,
    photo: '/images/renata.jpg',
    photoAlt: 'Renata Oliveira sorrindo em cozinha iluminada com plantas',
    city: 'São Paulo, SP',
    region: 'Perdizes',
    neighborhood: 'Perdizes',
    distanceKm: 3.1,
    rate: 55,
    rating: 4.95,
    reviewsCount: 73,
    experienceYears: 15,
    headline: 'Babá folguista',
    availableToday: true,
    availabilityLabel: 'Disponível este mês',
    filters: ['hoje', 'experientes', 'socorros', 'bercario'],
    badges: ['identidade', 'certificado', 'referencias'],
    bio: 'São 15 anos acompanhando famílias, de recém-nascidos a crianças em idade escolar. Cozinho refeições saudáveis e ajudo com lição de casa.',
    formation: 'Cuidadora Infantil SENAC',
    experienceLabel: '15 anos comprovados',
    certificateText: 'Certificado SENAC validado e Primeiros Socorros ativo.',
    referencesText: '5 famílias contatadas diretamente pela equipe Ninho.',
    specialties: [
      { label: 'Primeiros Socorros', icon: 'medical', tone: 'tertiary' },
      { label: 'Introdução Alimentar', icon: 'food', tone: 'secondary' },
      { label: 'Cuidados com Recém-nascidos', icon: 'baby', tone: 'tertiary' },
      { label: 'Não fumante', icon: 'smoke-free', tone: 'outline' },
    ],
    availabilityTag: 'Folguista',
    week: fullWeek(['Seg', 'Ter', 'Qua']),
    periodText: 'Integral de quinta a domingo (08h–20h)',
    schedule: [
      { day: 'Segunda a quarta', slots: 'Ocupada' },
      { day: 'Quinta a domingo', slots: '08h–20h' },
    ],
    reviews: [
      {
        id: 'r1',
        author: 'Gustavo A.',
        initial: 'G',
        context: 'Pai dos gêmeos Davi e Lucas (2 anos) • Perdizes',
        rating: 5,
        text: 'Experiência que faz toda a diferença. A Renata dá conta de dois pequenos com uma tranquilidade impressionante.',
        date: '2025-03',
        dateLabel: 'Março de 2025',
      },
    ],
  },
]

export function getNanny(id: string) {
  return NANNIES.find((nanny) => nanny.id === id)
}

export const CURRENT_USER = {
  name: 'Mariana',
  fullName: 'Mariana Barros',
  initial: 'M',
  neighborhood: 'Pinheiros',
  city: 'São Paulo, SP',
  children: [{ name: 'Theo', age: '1 ano e 6 meses' }],
}

export const formatPrice = (value: number) => `R$ ${value}`
export const formatRating = (value: number) => value.toFixed(value % 1 === 0 ? 1 : 2).replace(/0$/, '')
export const formatKm = (value: number) => `${value.toString().replace('.', ',')} km`
