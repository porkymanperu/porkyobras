import { useState, useRef, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'

interface BeforeAfterSliderProps {
  beforeImage: string
  afterImage: string
  altText: string
  beforeDate?: string | null
  afterDate?: string | null
}

export function BeforeAfterSlider({ beforeImage, afterImage, altText, beforeDate, afterDate }: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const [isInteracting, setIsInteracting] = useState(false)
  const [containerWidth, setContainerWidth] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const isDraggingRef = useRef(false)

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
    setIsInteracting(true)
    
    // Reset interaction state after movement completes
    setTimeout(() => setIsInteracting(false), 50)
  }, [])

  const handleMouseDown = useCallback(() => {
    isDraggingRef.current = true
    setIsDragging(true)
  }, [])
  
  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return
    
    // Cancel previous RAF if exists to avoid queuing multiple frames
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    
    // Schedule move on next animation frame for 60 FPS throttling
    rafRef.current = requestAnimationFrame(() => {
      handleMove(e.clientX)
    })
  }, [handleMove])

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false
    setIsDragging(false)
    setIsInteracting(false)
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX)
    }
  }, [handleMove])

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('pointermove', handlePointerMove as any, { passive: true })
      document.addEventListener('pointerup', handlePointerUp)
      return () => {
        document.removeEventListener('pointermove', handlePointerMove as any)
        document.removeEventListener('pointerup', handlePointerUp)
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current)
        }
      }
    }
  }, [isDragging, handlePointerMove, handlePointerUp])

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth)
      }
    }

    updateWidth()

    const resizeObserver = new ResizeObserver(updateWidth)
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }

    return () => {
      resizeObserver.disconnect()
    }
  }, [beforeImage, afterImage])

  const animateToPosition = (position: number) => {
    setSliderPosition(position)
  }

  return (
    <div className="space-y-1.5">
      <div 
        ref={containerRef}
        className="relative w-full h-40 rounded-lg overflow-hidden border border-border select-none touch-none cursor-ew-resize"
        onTouchMove={handleTouchMove}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).tagName === 'IMG') {
            handleMouseDown()
            handleMove(e.clientX)
          }
        }}
      >
        <img
          src={afterImage}
          alt={`${altText} - Ahora`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.src = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'
          }}
        />

        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={beforeImage}
            alt={`${altText} - Antes`}
            className="absolute inset-0 h-full object-cover pointer-events-none"
            loading="lazy"
            decoding="async"
            style={{ 
              width: containerWidth > 0 ? `${containerWidth}px` : '100%',
              maxWidth: 'none'
            }}
            draggable={false}
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'
            }}
          />
        </div>

        {sliderPosition < 100 && (
          <>
            <div 
              className="absolute top-2 right-2 px-1.5 py-0.5 bg-background/90 backdrop-blur-sm rounded text-[10px] font-semibold text-foreground border border-border shadow-sm transition-opacity duration-300"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                opacity: sliderPosition >= 75 ? 0 : 1
              }}
            >
              Ahora
            </div>
            {afterDate && (
              <div 
                className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-background/90 backdrop-blur-sm rounded text-[10px] font-medium text-foreground border border-border shadow-sm transition-opacity duration-300"
                style={{ 
                  fontFamily: 'Inter, sans-serif',
                  opacity: sliderPosition >= 75 ? 0 : 1
                }}
              >
                {new Date(afterDate).toLocaleDateString('es-PE', { year: 'numeric', month: 'short' })}
              </div>
            )}
          </>
        )}

        {sliderPosition > 0 && (
          <>
            <div 
              className="absolute top-2 left-2 px-1.5 py-0.5 bg-background/90 backdrop-blur-sm rounded text-[10px] font-semibold text-foreground border border-border shadow-sm transition-opacity duration-300"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                opacity: sliderPosition <= 25 ? 0 : 1
              }}
            >
              Antes
            </div>
            {beforeDate && (
              <div 
                className="absolute bottom-2 left-2 px-1.5 py-0.5 bg-background/90 backdrop-blur-sm rounded text-[10px] font-medium text-foreground border border-border shadow-sm transition-opacity duration-300"
                style={{ 
                  fontFamily: 'Inter, sans-serif',
                  opacity: sliderPosition <= 25 ? 0 : 1
                }}
              >
                {new Date(beforeDate).toLocaleDateString('es-PE', { year: 'numeric', month: 'short' })}
              </div>
            )}
          </>
        )}

        <div
          className="absolute top-0 bottom-0 w-1 bg-primary shadow-lg cursor-ew-resize"
          style={{ 
            left: `${sliderPosition}%`,
            transform: 'translateX(-50%)',
            transition: (isDragging || isInteracting) ? 'none' : 'left 0.15s ease-out',
            willChange: (isDragging || isInteracting) ? 'left' : 'auto'
          }}
          onPointerDown={handleMouseDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-full shadow-lg flex items-center justify-center">
            <div className="flex gap-0.5">
              <div className="w-0.5 h-3 bg-primary-foreground rounded-full" />
              <div className="w-0.5 h-3 bg-primary-foreground rounded-full" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-1.5 justify-center">
        <Button
          variant="outline"
          size="sm"
          onClick={() => animateToPosition(100)}
          className="text-[11px] h-7 px-2.5"
        >
          Ver Antes
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => animateToPosition(50)}
          className="text-[11px] h-7 px-2.5"
        >
          50/50
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => animateToPosition(0)}
          className="text-[11px] h-7 px-2.5"
        >
          Ver Ahora
        </Button>
      </div>
    </div>
  )
}
