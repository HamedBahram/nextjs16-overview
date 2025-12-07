import Link from 'next/link'

import Logo from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'

const navLinks = [
  { href: '/category/beauty', label: 'Beauty' },
  { href: '/category/smartphones', label: 'Tech' },
  { href: '/category/furniture', label: 'Home' },
  { href: '/category/womens-dresses', label: 'Fashion' },
]

export default function Header() {
  return (
    <header className='bg-background/50 fixed top-0 right-0 left-0 z-50 py-6 backdrop-blur-sm'>
      <div className='container max-w-7xl'>
        <div className='flex items-center justify-between'>
          <Logo />

          <nav className='hidden items-center gap-6 md:flex'>
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className='text-muted-foreground hover:text-foreground text-sm font-medium transition-colors'
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
