import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { X, ArrowSquareOut } from '@phosphor-icons/react'
import type { Obra } from '@/lib/types'
import { ESTADO_LABELS, ESTADO_COLORS, TIPO_OBRA_ICONS, TIPO_OBRA_LABELS } from '@/lib/constants'
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider'

interface ObraDetailProps {
  obra: Obra | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ObraDetail({ obra, open, onOpenChange }: ObraDetailProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  if (!obra) return null

  const shouldTruncate = obra.descripcion.length > 150
  const displayDescription = isExpanded || !shouldTruncate 
    ? obra.descripcion 
    : obra.descripcion.slice(0, 150) + '...'

  const Icon = TIPO_OBRA_ICONS[obra.tipo_obra]
  const imageUrl = obra.foto_actual_url || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'
  const hasBeforeAfter = obra.foto_anterior_url && obra.foto_actual_url

  return (
    <Drawer open={open} onOpenChange={onOpenChange} modal={true} dismissible={false}>
      <DrawerContent className="flex flex-col h-[90vh] md:h-[85vh] max-h-[90vh] md:max-h-[85vh] mt-[5vh] md:mt-[15vh]">
        <DrawerHeader className="relative flex items-start pb-3 border-b shrink-0 px-4 pt-4 md:pt-3">
          <div className="flex-1 pr-10">
            <DrawerTitle className="text-sm font-bold leading-tight mb-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {obra.nombre}
            </DrawerTitle>
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge className={`text-xs py-0 h-5 ${ESTADO_COLORS[obra.estado]}`}>
                {ESTADO_LABELS[obra.estado]}
              </Badge>
              <Badge variant="outline" className="gap-1 text-xs py-0 h-5">
                <Icon size={12} weight="bold" />
                {TIPO_OBRA_LABELS[obra.tipo_obra]}
              </Badge>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            className="absolute right-2 top-2 shrink-0 h-7 w-7 rounded-full hover:bg-accent z-10"
          >
            <X size={18} weight="bold" />
          </Button>
        </DrawerHeader>

        <div className="overflow-y-auto flex-1 overscroll-contain">
          <div className="p-3 space-y-2.5 pb-4">
            {hasBeforeAfter ? (
              <BeforeAfterSlider
                beforeImage={obra.foto_anterior_url!}
                afterImage={obra.foto_actual_url!}
                altText={obra.nombre}
                beforeDate={obra.fecha_foto_anterior}
                afterDate={obra.fecha_foto_actual}
              />
            ) : (
              <>
                <div className="rounded-lg overflow-hidden border border-border">
                  <img
                    src={imageUrl}
                    alt={obra.nombre}
                    className="w-full h-40 object-cover"
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'
                    }}
                  />
                </div>
                {obra.foto_actual_url && obra.fecha_foto_actual && (
                  <p className="text-[10px] text-muted-foreground px-1 -mt-1">
                    Foto: {new Date(obra.fecha_foto_actual).toLocaleDateString('es-PE', { year: 'numeric', month: 'short' })}
                  </p>
                )}
              </>
            )}

            <div>
              <h3 className="text-[10px] font-semibold text-muted-foreground mb-0.5 uppercase tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
                Ubicación
              </h3>
              <p className="text-xs text-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
                {obra.ubicacion_texto}
              </p>
            </div>

            <div>
              <h3 className="text-[10px] font-semibold text-muted-foreground mb-0.5 uppercase tracking-wide" style={{ fontFamily: 'Inter, sans-serif' }}>
                Descripción
              </h3>
              <p className="text-xs leading-relaxed text-foreground whitespace-pre-line" style={{ fontFamily: 'Inter, sans-serif', lineHeight: '1.4' }}>
                {displayDescription}
              </p>
              {shouldTruncate && (
                <Button
                  variant="link"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="px-0 h-auto mt-0.5 text-primary text-xs"
                >
                  {isExpanded ? 'Ver menos' : 'Ver más'}
                </Button>
              )}
            </div>

            {obra.link_mas_info && (
              <Button
                className="w-full h-9 gap-2 text-sm"
                onClick={() => window.open(obra.link_mas_info!, '_blank')}
              >
                <span>Ver más información</span>
                <ArrowSquareOut size={16} weight="bold" />
              </Button>
            )}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
