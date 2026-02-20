import type { TipoObra } from '@/lib/types'
import { TIPO_OBRA_STATS } from '@/lib/constants'
import { ChartBar } from '@phosphor-icons/react/dist/icons/ChartBar'

interface StatsBarProps {
  selectedType: TipoObra | 'todas'
}

export function StatsBar({ selectedType }: StatsBarProps) {
  const statText = TIPO_OBRA_STATS[selectedType]

  return (
    <div className="fixed top-[130px] md:top-[140px] left-0 right-0 bg-accent/80 border-y border-border z-[9999]">
      <div className="px-4 py-2 md:py-2.5 flex items-center justify-center gap-2">
        <ChartBar size={20} weight="bold" className="text-accent-foreground/70" />
        <p className="text-base md:text-lg font-semibold text-accent-foreground tracking-wide">
          {statText}
        </p>
      </div>
    </div>
  )
}
