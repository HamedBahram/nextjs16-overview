import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/types'

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://dummyjson.com/products/${id}`)
  return await res.json()
}

type Props = {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  const product = await getProduct(id)

  return (
    <section className='py-24'>
      <div className='container max-w-7xl'>
        <div className='mb-8'>
          <Link
            href={`/category/${product.category}`}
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
            Back to {product.category.split('-').join(' ')}
          </Link>
        </div>

        <div className='grid gap-12 lg:grid-cols-2'>
          {/* Image Gallery */}
          <div className='space-y-4'>
            <div className='bg-muted/30 border-border/50 relative aspect-square overflow-hidden rounded-2xl border'>
              <Image
                src={product.images[0] || product.thumbnail}
                alt={product.title}
                fill
                className='object-cover'
                sizes='(max-width: 1024px) 100vw, 50vw'
                priority
              />
            </div>

            {product.images.length > 1 && (
              <div className='grid grid-cols-4 gap-3'>
                {product.images.slice(0, 4).map((image, index) => (
                  <div
                    key={index}
                    className='bg-muted/30 border-border/50 hover:border-primary/50 relative aspect-square cursor-pointer overflow-hidden rounded-xl border transition-colors'
                  >
                    <Image
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      fill
                      className='object-cover'
                      sizes='(max-width: 1024px) 25vw, 12.5vw'
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className='flex flex-col'>
            {product.brand && (
              <span className='text-muted-foreground mb-2 text-sm font-medium tracking-wider uppercase'>
                {product.brand}
              </span>
            )}

            <h1 className='text-foreground text-3xl font-bold tracking-tight'>
              {product.title}
            </h1>

            <div className='mt-4 flex items-center gap-3'>
              <div className='flex items-center'>
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`h-5 w-5 ${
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
              <span className='text-muted-foreground'>
                {product.rating.toFixed(1)} ({product.reviews.length} reviews)
              </span>
            </div>

            <div className='mt-6'>
              <span className='text-foreground text-4xl font-bold'>
                ${product.price.toFixed(2)}
              </span>
            </div>

            <p className='text-muted-foreground mt-6 text-lg leading-relaxed'>
              {product.description}
            </p>

            <div className='mt-6 flex flex-wrap gap-2'>
              {product.tags.map(tag => (
                <span
                  key={tag}
                  className='bg-primary/10 text-primary rounded-full px-3 py-1 text-sm font-medium'
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className='border-border/50 mt-8 grid grid-cols-2 gap-4 rounded-xl border p-4'>
              <div>
                <span className='text-muted-foreground text-sm'>SKU</span>
                <p className='text-foreground font-medium'>{product.sku}</p>
              </div>
              <div>
                <span className='text-muted-foreground text-sm'>Stock</span>
                <p className='text-foreground font-medium'>
                  {product.stock} units
                </p>
              </div>
              <div>
                <span className='text-muted-foreground text-sm'>Min Order</span>
                <p className='text-foreground font-medium'>
                  {product.minimumOrderQuantity} units
                </p>
              </div>
              <div>
                <span className='text-muted-foreground text-sm'>Weight</span>
                <p className='text-foreground font-medium'>
                  {product.weight} kg
                </p>
              </div>
            </div>

            <div className='border-border/50 mt-4 space-y-3 rounded-xl border p-4'>
              <div className='flex items-center gap-3'>
                <svg
                  className='text-primary h-5 w-5'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4'
                  />
                </svg>
                <span className='text-foreground'>
                  {product.shippingInformation}
                </span>
              </div>
              <div className='flex items-center gap-3'>
                <svg
                  className='text-primary h-5 w-5'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
                  />
                </svg>
                <span className='text-foreground'>
                  {product.warrantyInformation}
                </span>
              </div>
              <div className='flex items-center gap-3'>
                <svg
                  className='text-primary h-5 w-5'
                  fill='none'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M16 15v-1a4 4 0 00-4-4H8m0 0l3 3m-3-3l3-3m9 14V5a2 2 0 00-2-2H6a2 2 0 00-2 2v16l4-2 4 2 4-2 4 2z'
                  />
                </svg>
                <span className='text-foreground'>{product.returnPolicy}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviews.length > 0 && (
          <div className='mt-16'>
            <h2 className='text-foreground text-2xl font-bold'>
              Customer Reviews
            </h2>
            <div className='mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
              {product.reviews.map((review, index) => (
                <div
                  key={index}
                  className='border-border/50 bg-card rounded-xl border p-5'
                >
                  <div className='flex items-center justify-between'>
                    <span className='text-foreground font-semibold'>
                      {review.reviewerName}
                    </span>
                    <div className='flex items-center'>
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating ? 'text-amber-400' : 'text-muted'
                          }`}
                          fill='currentColor'
                          viewBox='0 0 20 20'
                        >
                          <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className='text-muted-foreground mt-3'>{review.comment}</p>
                  <p className='text-muted-foreground mt-3 text-sm'>
                    {new Date(review.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
