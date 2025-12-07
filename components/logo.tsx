import Link from 'next/link'

export default function Logo() {
  return (
    <Link href='/' className='group flex items-center gap-2'>
      <span className='bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold transition-transform duration-300 group-hover:scale-110'>
        C
      </span>
      <span className='text-foreground text-xl font-bold tracking-tight'>
        Curio
      </span>
    </Link>
  )
}
