import {
  Baby,
  BookOpen,
  BriefcaseMedical,
  CigaretteOff,
  Moon,
  Music,
  Palette,
  Utensils,
  type LucideIcon,
} from 'lucide-react'
import type { SpecialtyIcon as SpecialtyIconKey, SpecialtyTone } from '@/lib/data'
import { cn } from '@/lib/utils'

const ICONS: Record<SpecialtyIconKey, LucideIcon> = {
  medical: BriefcaseMedical,
  food: Utensils,
  art: Palette,
  baby: Baby,
  'smoke-free': CigaretteOff,
  book: BookOpen,
  music: Music,
  moon: Moon,
}

const TONES: Record<SpecialtyTone, string> = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
  outline: 'text-outline',
}

export function SpecialtyIcon({
  icon,
  tone = 'primary',
  className,
}: {
  icon: SpecialtyIconKey
  tone?: SpecialtyTone
  className?: string
}) {
  const Icon = ICONS[icon]
  return <Icon aria-hidden="true" className={cn('size-4', TONES[tone], className)} />
}
