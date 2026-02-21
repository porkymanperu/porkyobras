import { useState } from 'react'
import { useLazyImage } from '@/hooks/useLazyImage'
import { generateBlurPlaceholder } from '@/lib/image-utils'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
  containerClassName?: string
  useVercelOptimization?: boolean
  imageWidth?: number
  imageQuality?: number
  fallbackSrc?: string
  onLoad?: () => void
}

export function LazyImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden',
  useVercelOptimization = true,
  imageWidth = 800,
  imageQuality = 75,
  fallbackSrc = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800',
  onLoad,
}: LazyImageProps) {
  const { ref, imageUrl, isLoaded, setIsLoaded } = useLazyImage({
    src,
    useVercelOptimization,
    imageWidth,
    imageQuality,
  })

  const [error, setError] = useState(false)

  const handleLoadComplete = () => {
    setIsLoaded(true)
    onLoad?.()
  }

  const handleError = () => {
    setError(true)
  }

  const blurPlaceholder = generateBlurPlaceholder()
  const displaySrc = error ? fallbackSrc : imageUrl || blurPlaceholder

  return (
    <div ref={ref} className={containerClassName}>
      {/* Blur placeholder - shown while loading */}
      {imageUrl && !isLoaded && (
        <img
          src={blurPlaceholder}
          alt={alt}
          className={`${className} blur-sm absolute inset-0`}
          aria-hidden="true"
        />
      )}

      {/* Main image - fades in when loaded */}
      {imageUrl && (
        <img
          src={displaySrc}
          alt={alt}
          className={`${className} transition-opacity duration-300`}
          style={{
            opacity: isLoaded ? 1 : 0,
          }}
          onLoad={handleLoadComplete}
          onError={handleError}
          loading="lazy"
          decoding="async"
        />
      )}

      {/* Fallback for when not visible yet */}
      {!imageUrl && (
        <div className={`${className} bg-muted animate-pulse`} />
      )}
    </div>
  )
}
