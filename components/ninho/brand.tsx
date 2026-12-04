import Image from 'next/image'

export function Brand() {
  return (
    <div className="flex items-center gap-2">
      <Image src="/icons/icon-192.png" alt="" width={32} height={32} className="size-8 rounded-lg" />
      <span className="font-heading text-headline-md font-bold tracking-tight text-primary">Ninho</span>
    </div>
  )
}
