import Link from 'next/link'
import { Suspense } from 'react'
import { Year } from '@/components/year'

const shopLinks = [
  { href: '/category/beauty', label: 'Beauty' },
  { href: '/category/smartphones', label: 'Electronics' },
  { href: '/category/furniture', label: 'Home & Living' },
  { href: '/category/womens-dresses', label: 'Fashion' },
  { href: '/category/groceries', label: 'Groceries' },
]

const supportLinks = [
  { href: '#', label: 'Help Center' },
  { href: '#', label: 'Shipping Info' },
  { href: '#', label: 'Returns' },
  { href: '#', label: 'Track Order' },
]

const companyLinks = [
  { href: '#', label: 'About Us' },
  { href: '#', label: 'Careers' },
  { href: '#', label: 'Press' },
  { href: '#', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className='border-border/50 mt-auto border-t'>
      <div className='container max-w-7xl py-12'>
        <div className='grid grid-cols-2 gap-24 md:grid-cols-4'>
          {/* Brand */}
          <div className='col-span-2 md:col-span-1'>
            <Link href='/' className='flex items-center gap-2'>
              <span className='bg-primary text-primary-foreground flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold'>
                C
              </span>
              <span className='text-foreground text-xl font-bold tracking-tight'>
                Curio
              </span>
            </Link>
            <p className='text-muted-foreground mt-4 text-sm leading-relaxed'>
              Discover curious finds across beauty, tech, home, and fashion.
              Quality products, curated for you.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className='text-foreground font-semibold'>Shop</h3>
            <ul className='mt-4 space-y-3'>
              {shopLinks.map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className='text-muted-foreground hover:text-foreground text-sm transition-colors'
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className='text-foreground font-semibold'>Support</h3>
            <ul className='mt-4 space-y-3'>
              {supportLinks.map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className='text-muted-foreground hover:text-foreground text-sm transition-colors'
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className='text-foreground font-semibold'>Company</h3>
            <ul className='mt-4 space-y-3'>
              {companyLinks.map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className='text-muted-foreground hover:text-foreground text-sm transition-colors'
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className='border-border/50 mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row'>
          <p className='text-muted-foreground text-sm'>
            &copy;{' '}
            <Suspense>
              <Year />
            </Suspense>{' '}
            Curio. All rights reserved.
          </p>
          <p className='text-muted-foreground text-sm'>
            Template by{' '}
            <Link
              target='_blank'
              rel='noopener noreferrer'
              href='https://www.hamedbahram.io/'
              className='text-foreground hover:text-primary font-medium transition-colors'
            >
              Hamed Bahram
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
