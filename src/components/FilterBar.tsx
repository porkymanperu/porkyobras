import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CaretDown } from '@phosphor-icons/react/dist/icons/CaretDown'
import { Rows } from '@phosphor-icons/react/dist/icons/Rows'
import type { TipoObra } from '@/lib/types'
import { TIPO_OBRA_LABELS, TIPO_OBRA_ICONS, TIPO_OBRA_COLORS } from '@/lib/constants'
import { FilterModal } from './FilterModal'

interface FilterBarProps {
  selectedType: TipoObra | 'todas'
  onTypeChange: (type: TipoObra | 'todas') => void
}

export function FilterBar({ selectedType, onTypeChange }: FilterBarProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const currentLabel = selectedType === 'todas' ? 'Todas las obras' : TIPO_OBRA_LABELS[selectedType]
  const CurrentIcon = selectedType !== 'todas' ? TIPO_OBRA_ICONS[selectedType] : Rows
  const currentColor = selectedType !== 'todas' ? TIPO_OBRA_COLORS[selectedType] : 'oklch(0.60 0.15 200)'

  return (
    <>
      <div className="fixed top-[76px] md:top-[84px] left-0 right-0 bg-background/98 border-b border-border shadow-sm z-[10000]">
        <div className="px-4 py-2.5 md:px-6 md:py-3">
          <div className="flex items-center gap-3">
            <label htmlFor="tipo-filter" className="text-sm font-medium text-foreground whitespace-nowrap" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Tipo de obra:
            </label>
            <Button
              id="tipo-filter"
              onClick={() => setIsModalOpen(true)}
              variant="outline"
              className="flex-1 h-10 justify-between gap-2 bg-card border-input hover:bg-card/80 hover:border-primary transition-colors min-w-0"
              title="Haz clic para cambiar la categoría de obra"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div 
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0"
                  style={{ backgroundColor: currentColor }}
                >
                  <CurrentIcon size={14} weight="fill" />
                </div>
                <span className="text-sm text-foreground truncate">{currentLabel}</span>
              </div>
              <CaretDown size={18} className="text-muted-foreground flex-shrink-0" weight="bold" />
            </Button>
          </div>
        </div>
      </div>

      <FilterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedType={selectedType}
        onTypeChange={onTypeChange}
      />
    </>
  )
}
