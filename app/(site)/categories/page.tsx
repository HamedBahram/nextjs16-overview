import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { Category } from '@/lib/types'
import { getCategoryEmoji } from '@/lib/utils'

async function getCategories(): Promise<Category[]> {
  'use cache'
  cacheLife('weeks')
  const res = await fetch('https://dummyjson.com/products/categories')
  return await res.json()
}

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <section className='py-24'>
      <div className='container max-w-7xl'>
        <div className='mb-8'>
          <Link
            href='/'
            className='text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors'
          >
            <svg
              className='h-4 w-4'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M15 19l-7-7 7-7'
              />
            </svg>
            Back to home
          </Link>
        </div>

        <div className='mb-10'>
          <h1 className='text-foreground text-3xl font-bold tracking-tight'>
            All Categories
          </h1>
          <p className='text-muted-foreground mt-2'>
            Browse our {categories.length} product categories
          </p>
        </div>

        <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
          {categories.map(category => (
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

                <h2 className='text-foreground font-semibold tracking-tight'>
                  {category.name}
                </h2>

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
      </div>
    </section>
  )
}
