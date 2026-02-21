import { useEffect, useRef, useState } from 'react'
import { optimizeImageUrl } from '@/lib/image-utils'

interface UseLazyImageProps {
  src: string
  useVercelOptimization?: boolean
  imageWidth?: number
  imageQuality?: number
}

export function useLazyImage({
  src,
  useVercelOptimization = true,
  imageWidth = 800,
  imageQuality = 75,
}: UseLazyImageProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Unobserve after image becomes visible
          if (ref.current) {
            observer.unobserve(ref.current)
          }
        }
      },
      {
        threshold: 0.01, // Trigger when even 1% is visible
        rootMargin: '50px', // Start loading 50px before entering viewport
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [])

  // Determine which URL to use
  const imageUrl = isVisible && useVercelOptimization 
    ? optimizeImageUrl(src, imageWidth, imageQuality)
    : isVisible
    ? src
    : null

  return {
    ref,
    imageUrl,
    isVisible,
    isLoaded,
    setIsLoaded,
  }
}
