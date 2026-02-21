import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import type { TipoObra } from '@/lib/types'
import { TIPO_OBRA_LABELS, TIPO_OBRA_ICONS, TIPO_OBRA_COLORS } from '@/lib/constants'

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
  selectedType: TipoObra | 'todas'
  onTypeChange: (type: TipoObra | 'todas') => void
}

export function FilterModal({ isOpen, onClose, selectedType, onTypeChange }: FilterModalProps) {
  const handleSelect = (type: TipoObra | 'todas') => {
    onTypeChange(type)
    onClose()
  }

  const categories = [
    { id: 'todas', label: 'Todas las obras', icon: null, color: null },
    ...Object.entries(TIPO_OBRA_LABELS).map(([key, label]) => ({
      id: key as TipoObra,
      label,
      icon: TIPO_OBRA_ICONS[key as TipoObra],
      color: TIPO_OBRA_COLORS[key as TipoObra],
    })),
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto fixed z-[10002]">
        <DialogHeader>
          <DialogTitle className="text-xl">Seleccionar tipo de obra</DialogTitle>
          <DialogDescription>
            Elige la categoría de obra que deseas explorar en el mapa
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 py-4">
          {categories.map((category) => {
            const Icon = category.icon
            const isSelected = selectedType === category.id
            
            return (
              <button
                key={category.id}
                onClick={() => handleSelect(category.id as TipoObra | 'todas')}
                className={`
                  flex flex-col items-center justify-center p-4 rounded-lg
                  transition-all duration-200 border-2
                  ${isSelected 
                    ? 'border-primary bg-primary/10 shadow-md ring-2 ring-primary/50' 
                    : 'border-border bg-card hover:border-primary/50 hover:shadow-sm'
                  }
                `}
              >
                {Icon && (
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-2 text-white"
                    style={{ backgroundColor: category.color || 'var(--primary)' }}
                  >
                    <Icon size={24} weight="fill" />
                  </div>
                )}
                {!Icon && (
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mb-2 bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                    <span className="text-lg font-bold">✓</span>
                  </div>
                )}
                <span className="text-xs md:text-sm font-medium text-center text-foreground break-words">
                  {category.label}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cerrar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
