import Link from 'next/link'
import { Suspense } from 'react'
import { getCategoryEmoji } from '@/lib/utils'
import { Category, Product } from '@/lib/types'

import { ProductCard } from '@/components/product-card'

async function getCategories(): Promise<Category[]> {
  'use cache'
  const res = await fetch('https://dummyjson.com/products/categories')
  return await res.json()
}

// Dynamic data fetching - no cache, fresh on every request
async function getFeaturedProducts(): Promise<Product[]> {
  const res = await fetch(
    'https://dummyjson.com/products?limit=8&sortBy=rating&order=desc'
  )
  const data = await res.json()
  return data.products
}

// Dynamic component for featured products - fetches fresh data on each request
async function FeaturedProducts() {
  const featuredProducts = await getFeaturedProducts()

  return (
    <div className='grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4'>
      {featuredProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

// Loading skeleton for streaming
function FeaturedProductsSkeleton() {
  return (
    <div className='grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4'>
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className='border-border/50 animate-pulse rounded-2xl border p-4'
        >
          <div className='bg-muted aspect-square rounded-xl' />
          <div className='bg-muted mt-4 h-4 w-3/4 rounded' />
          <div className='bg-muted mt-2 h-4 w-1/2 rounded' />
        </div>
      ))}
    </div>
  )
}

const highlights = [
  {
    icon: '🚚',
    title: 'Free Shipping',
    description: 'On orders over $50',
  },
  {
    icon: '↩️',
    title: 'Easy Returns',
    description: '30-day return policy',
  },
  {
    icon: '🔒',
    title: 'Secure Payment',
    description: '100% secure checkout',
  },
  {
    icon: '💬',
    title: '24/7 Support',
    description: 'Dedicated support team',
  },
]

export default async function Home() {
  // Categories are cached (static), featured products are dynamic (streamed)
  const categories = await getCategories()

  return (
    <>
      {/* Hero Section */}
      <section className='relative overflow-hidden py-32 md:py-40'>
        <div className='from-primary/5 via-primary/10 to-background pointer-events-none absolute inset-0 bg-linear-to-b' />
        <div className='from-primary/20 pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] via-transparent to-transparent opacity-50' />

        <div className='relative container max-w-7xl'>
          <div className='mx-auto max-w-3xl text-center'>
            <span className='bg-primary/10 text-primary mb-6 inline-block rounded-full px-4 py-1.5 text-sm font-medium'>
              New arrivals every week
            </span>
            <h1 className='text-foreground text-4xl font-bold tracking-tight md:text-6xl'>
              Discover Curious
              <span className='text-primary'> Finds</span>
            </h1>
            <p className='text-muted-foreground mx-auto mt-6 max-w-xl text-lg'>
              From beauty essentials to cutting-edge tech, find quality products
              curated just for you. Start exploring today.
            </p>
            <div className='mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row'>
              <Link
                href='/categories'
                className='bg-primary text-primary-foreground hover:bg-primary/90 inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-medium transition-colors'
              >
                Browse Categories
              </Link>
              <Link
                href='#featured'
                className='border-border hover:bg-muted inline-flex h-12 items-center justify-center rounded-full border px-8 text-sm font-medium transition-colors'
              >
                View Featured
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className='border-border/50 border-y'>
        <div className='container max-w-7xl'>
          <div className='divide-border/50 grid grid-cols-2 divide-x divide-y md:grid-cols-4 md:divide-y-0'>
            {highlights.map(item => (
              <div key={item.title} className='px-6 py-8 text-center'>
                <span className='text-3xl'>{item.icon}</span>
                <h3 className='text-foreground mt-3 font-semibold'>
                  {item.title}
                </h3>
                <p className='text-muted-foreground mt-1 text-sm'>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id='categories' className='py-20'>
        <div className='container max-w-7xl'>
          <div className='mb-10 flex items-end justify-between'>
            <div>
              <h2 className='text-foreground text-3xl font-bold tracking-tight'>
                Shop by Category
              </h2>
              <p className='text-muted-foreground mt-2'>
                Find exactly what you&apos;re looking for
              </p>
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'>
            {categories.slice(0, 8).map(category => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className='group border-border/50 from-card to-card/80 hover:border-primary/30 hover:shadow-primary/5 relative overflow-hidden rounded-2xl border bg-linear-to-br p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'
              >
                <div className='from-primary/5 absolute inset-0 bg-linear-to-br via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100' />

                <div className='relative z-10'>
                  <div className='bg-primary/10 mb-3 flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-transform duration-300 group-hover:scale-110'>
                    {getCategoryEmoji(category.slug)}
                  </div>

                  <h3 className='text-foreground font-semibold tracking-tight'>
                    {category.name}
                  </h3>

                  <div className='text-primary mt-2 flex items-center text-sm font-medium opacity-0 transition-all duration-300 group-hover:opacity-100'>
                    Browse
                    <svg
                      className='ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1'
                      fill='none'
                      viewBox='0 0 24 24'
                      stroke='currentColor'
                    >
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M13 7l5 5m0 0l-5 5m5-5H6'
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className='mt-8 text-center'>
            <Link
              href='/categories'
              className='text-primary hover:text-primary/80 inline-flex items-center text-sm font-medium'
            >
              View all {categories.length} categories
              <svg
                className='ml-1 h-4 w-4'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M17 8l4 4m0 0l-4 4m4-4H3'
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products - Dynamic with Suspense streaming */}
      <section id='featured' className='bg-muted/30 py-20'>
        <div className='container max-w-7xl'>
          <div className='mb-10 flex items-end justify-between'>
            <div>
              <h2 className='text-foreground text-3xl font-bold tracking-tight'>
                Featured Products
              </h2>
              <p className='text-muted-foreground mt-2'>
                Top-rated items our customers love
              </p>
            </div>
          </div>

          <Suspense fallback={<FeaturedProductsSkeleton />}>
            <FeaturedProducts />
          </Suspense>
        </div>
      </section>

      {/* CTA Banner */}
      <section className='py-20'>
        <div className='container max-w-7xl'>
          <div className='from-primary to-primary/80 relative overflow-hidden rounded-3xl bg-linear-to-br px-8 py-16 text-center md:px-16'>
            <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent' />
            <div className='relative z-10'>
              <h2 className='text-primary-foreground text-3xl font-bold md:text-4xl'>
                Join the Curio Community
              </h2>
              <p className='text-primary-foreground/80 mx-auto mt-4 max-w-xl'>
                Subscribe to our newsletter for exclusive deals, new arrivals,
                and curated picks delivered straight to your inbox.
              </p>
              <form className='mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row'>
                <input
                  type='email'
                  placeholder='Enter your email'
                  className='placeholder:text-muted-foreground text-foreground h-12 flex-1 rounded-full bg-white px-5 text-sm focus:ring-2 focus:ring-white/50 focus:outline-none'
                />
                <button
                  type='submit'
                  className='bg-foreground text-background hover:bg-foreground/90 h-12 rounded-full px-8 text-sm font-medium transition-colors'
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
