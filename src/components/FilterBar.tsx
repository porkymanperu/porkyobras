import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { TipoObra } from '@/lib/types'
import { TIPO_OBRA_LABELS } from '@/lib/constants'

interface FilterBarProps {
  selectedType: TipoObra | 'todas'
  onTypeChange: (type: TipoObra | 'todas') => void
}

export function FilterBar({ selectedType, onTypeChange }: FilterBarProps) {
  return (
    <div className="fixed top-[76px] md:top-[84px] left-0 right-0 bg-background/98 backdrop-blur-sm border-b border-border shadow-sm z-[10000]">
      <div className="px-4 py-2.5 md:px-6 md:py-3">
        <div className="flex items-center gap-3">
          <label htmlFor="tipo-filter" className="text-sm font-medium text-foreground whitespace-nowrap" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Tipo de obra:
          </label>
          <Select value={selectedType} onValueChange={onTypeChange}>
            <SelectTrigger id="tipo-filter" className="flex-1 h-10 min-h-[40px] bg-card border-input">
              <SelectValue placeholder="Seleccionar tipo" />
            </SelectTrigger>
            <SelectContent className="max-h-[300px] z-[10001]">
              <SelectItem value="todas">Todas las obras</SelectItem>
              {Object.entries(TIPO_OBRA_LABELS).map(([key, label]) => (
                <SelectItem key={key} value={key}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
