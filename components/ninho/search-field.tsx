import { cn } from '@/lib/utils'

export function SearchField({
  leading,
  trailing,
  className,
  ...props
}: React.ComponentProps<'input'> & { leading?: React.ReactNode; trailing?: React.ReactNode }) {
  return (
    <label
      className={cn(
        'flex h-12 items-center gap-2.5 rounded-xl border border-outline-variant/70 bg-surface-container-lowest px-3.5 shadow-soft transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15',
        className,
      )}
    >
      {leading}
      <span className="sr-only">Buscar por bairro, nome ou especialidade</span>
      <input
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Onde você precisa de uma babá? Ex: Pinheiros, SP"
        className="w-full min-w-0 bg-transparent text-body-md text-on-surface outline-none placeholder:text-outline [&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      {trailing}
    </label>
  )
}
