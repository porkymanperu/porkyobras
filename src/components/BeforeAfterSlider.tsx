import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'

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
  const [containerWidth, setContainerWidth] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
    setSliderPosition(percentage)
  }

  const handleMouseDown = () => setIsDragging(true)
  
  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX)
    }
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX)
    }
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging])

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
      >
        <img
          src={afterImage}
          alt={`${altText} - Ahora`}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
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

        <motion.div
          className="absolute top-0 bottom-0 w-1 bg-primary shadow-lg cursor-ew-resize"
          style={{ left: `${sliderPosition}%`, x: '-50%' }}
          onMouseDown={handleMouseDown}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-full shadow-lg flex items-center justify-center">
            <div className="flex gap-0.5">
              <div className="w-0.5 h-3 bg-primary-foreground rounded-full" />
              <div className="w-0.5 h-3 bg-primary-foreground rounded-full" />
            </div>
          </div>
        </motion.div>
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
