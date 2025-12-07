'use client'

import { useState } from 'react'
import Image from 'next/image'

type ProductImageGalleryProps = {
  images: string[]
  thumbnail: string
  title: string
}

export function ProductImageGallery({
  images,
  thumbnail,
  title,
}: ProductImageGalleryProps) {
  const allImages = images.length > 0 ? images : [thumbnail]
  const [selectedIndex, setSelectedIndex] = useState(0)

  return (
    <div className='space-y-4'>
      <div className='bg-muted/30 border-border/50 relative aspect-square overflow-hidden rounded-2xl border'>
        <Image
          src={allImages[selectedIndex]}
          alt={title}
          fill
          className='object-cover'
          sizes='(max-width: 1024px) 100vw, 50vw'
          priority
        />
      </div>

      {allImages.length > 1 && (
        <div className='grid grid-cols-4 gap-3'>
          {allImages.slice(0, 4).map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`bg-muted/30 relative aspect-square cursor-pointer overflow-hidden rounded-xl border transition-colors ${
                selectedIndex === index
                  ? 'border-primary ring-primary/20 ring-2'
                  : 'border-border/50 hover:border-primary/50'
              }`}
            >
              <Image
                src={image}
                alt={`${title} ${index + 1}`}
                fill
                className='object-cover'
                sizes='(max-width: 1024px) 25vw, 12.5vw'
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
