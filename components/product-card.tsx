import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'

type ProductCardProps = {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      className='border-border/50 bg-card hover:border-primary/30 hover:shadow-primary/5 group relative flex flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg'
    >
      <div className='from-primary/5 pointer-events-none absolute inset-0 bg-linear-to-br via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100' />

      <div className='bg-muted/30 relative aspect-square overflow-hidden'>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className='object-cover transition-transform duration-500 group-hover:scale-105'
          sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
        />
      </div>

      <div className='relative z-10 flex flex-1 flex-col p-5'>
        {product.brand && (
          <span className='text-muted-foreground mb-1 text-xs font-medium tracking-wider uppercase'>
            {product.brand}
          </span>
        )}

        <h2 className='text-foreground line-clamp-2 font-semibold'>
          {product.title}
        </h2>

        <p className='text-muted-foreground mt-2 line-clamp-2 text-sm'>
          {product.description}
        </p>

        <div className='mt-3 flex items-center gap-1.5'>
          <div className='flex items-center'>
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-amber-400'
                    : 'text-muted'
                }`}
                fill='currentColor'
                viewBox='0 0 20 20'
              >
                <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
              </svg>
            ))}
          </div>
          <span className='text-muted-foreground text-sm'>
            {product.rating.toFixed(1)}
          </span>
        </div>

        <div className='mt-auto pt-4'>
          <div className='flex items-center justify-between'>
            <span className='text-foreground text-xl font-bold'>
              ${product.price.toFixed(2)}
            </span>

            <span className='text-primary flex items-center text-sm font-medium opacity-0 transition-all duration-300 group-hover:opacity-100'>
              View product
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
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
