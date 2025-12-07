import Link from 'next/link'
import { cacheLife } from 'next/cache'
import { ProductsResponse } from '@/lib/types'

import { ProductCard } from '@/components/product-card'

async function getProducts(slug: string): Promise<ProductsResponse> {
  const res = await fetch(`https://dummyjson.com/products/category/${slug}`)
  return await res.json()
}

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const res = await fetch('https://dummyjson.com/products/categories')
  const categories: { slug: string }[] = await res.json()
  return categories.map(category => ({ slug: category.slug }))
}

export default async function CategoryPage({ params }: Props) {
  'use cache'
  cacheLife('weeks')
  const { slug } = await params
  const { products, total } = await getProducts(slug)

  const categoryName = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

  return (
    <section className='py-24'>
      <div className='container max-w-7xl'>
        <div className='mb-8'>
          <Link
            href='/categories'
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
            Back to categories
          </Link>
        </div>

        <div className='mb-10'>
          <h1 className='text-foreground text-3xl font-bold tracking-tight'>
            {categoryName}
          </h1>
          <p className='text-muted-foreground mt-2'>
            {total} product{total !== 1 ? 's' : ''} available
          </p>
        </div>

        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length === 0 && (
          <div className='py-20 text-center'>
            <p className='text-muted-foreground text-lg'>
              No products found in this category.
            </p>
            <Link
              href='/'
              className='text-primary hover:text-primary/80 mt-4 inline-block font-medium'
            >
              Browse all categories
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
