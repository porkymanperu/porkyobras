import { useState } from 'react'
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { X } from '@phosphor-icons/react'
import type { Obra, TipoObra } from '@/lib/types'
import { TIPO_OBRA_LABELS, ESTADO_LABELS, ESTADO_COLORS } from '@/lib/constants'

interface ObrasPanelProps {
  obras: Obra[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onObraClick: (obra: Obra) => void
}

export function ObrasPanel({ obras, open, onOpenChange, onObraClick }: ObrasPanelProps) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()
  const filteredObras = normalizedQuery
    ? obras.filter(obra => obra.nombre.toLowerCase().includes(normalizedQuery))
    : obras

  // Group obras by tipo_obra
  const obrasByType = filteredObras.reduce<Record<TipoObra, Obra[]>>((acc, obra) => {
    if (!acc[obra.tipo_obra]) {
      acc[obra.tipo_obra] = []
    }
    acc[obra.tipo_obra].push(obra)
    return acc
  }, {} as Record<TipoObra, Obra[]>)

  // Sort categories by number of obras (descending)
  const sortedTypes = Object.keys(obrasByType).sort((a, b) => 
    obrasByType[b as TipoObra].length - obrasByType[a as TipoObra].length
  ) as TipoObra[]

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="flex flex-col h-[90vh] md:h-[85vh] max-h-[90vh] md:max-h-[85vh] mt-[5vh] md:mt-[15vh] left-0 right-auto w-[90vw] sm:w-[400px]">
        <DrawerHeader className="relative flex items-start pb-3 border-b shrink-0 px-4 pt-4 md:pt-3">
          <div className="flex-1 pr-10">
            <DrawerTitle className="text-lg font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Catálogo de Obras
            </DrawerTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {filteredObras.length} obras en total
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-2 h-8 w-8 shrink-0"
            onClick={() => onOpenChange(false)}
          >
            <X size={20} weight="bold" />
          </Button>
        </DrawerHeader>

        <div className="px-4 pt-3">
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar obra por nombre..."
            className="h-10"
          />
        </div>

        <div className="flex-1 overflow-y-auto px-4">
          <div className="py-4 space-y-6">
            {sortedTypes.map(tipo => (
              <div key={tipo} className="space-y-3">
                <div className="flex items-center gap-2 sticky top-0 bg-background py-2 z-10">
                  <h3 className="text-sm font-semibold text-foreground" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {TIPO_OBRA_LABELS[tipo]}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {obrasByType[tipo].length}
                  </Badge>
                </div>

                <div className="space-y-2">
                  {obrasByType[tipo].map(obra => (
                    <button
                      key={obra.id}
                      onClick={() => {
                        onObraClick(obra)
                        onOpenChange(false)
                      }}
                      className="w-full flex items-start gap-3 p-2 rounded-lg hover:bg-accent transition-colors text-left group"
                    >
                      <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted shrink-0">
                        <img
                          src={obra.foto_actual_url || obra.foto_anterior_url || 'https://dummyimage.com/400x300/cccccc/000000&text=Sin+foto'}
                          alt={obra.nombre}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = 'https://dummyimage.com/400x300/cccccc/000000&text=Sin+foto'
                          }}
                        />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <h4 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                          {obra.nombre}
                        </h4>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${ESTADO_COLORS[obra.estado]}`}
                        >
                          {ESTADO_LABELS[obra.estado]}
                        </Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
