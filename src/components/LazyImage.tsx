import { useState } from 'react'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  containerClassName?: string
  fallbackSrc?: string
}

export function LazyImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden',
  fallbackSrc = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
}: LazyImageProps) {
  const [error, setError] = useState(false)

  const displaySrc = error ? fallbackSrc : src

  return (
    <div className={containerClassName}>
      <img
        src={displaySrc}
        alt={alt}
        className={className}
        onError={() => setError(true)}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}
