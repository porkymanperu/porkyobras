import { useState, useEffect } from 'react'
import { useKV } from '@github/spark/hooks'
import { Toaster } from 'sonner'
import { Header } from '@/components/Header'
import { FilterBar } from '@/components/FilterBar'
import { StatsBar } from '@/components/StatsBar'
import { MapView } from '@/components/MapView'
import { ObraDetail } from '@/components/ObraDetail'
import { ShareFAB } from '@/components/ShareFAB'
import { ShareSheet } from '@/components/ShareSheet'
import type { Obra, TipoObra } from '@/lib/types'
import { OBRAS_SEED } from '@/lib/seed-data'

function App() {
  const [obras, setObras] = useKV<Obra[]>('obras', OBRAS_SEED)
  const [selectedType, setSelectedType] = useState<TipoObra | 'todas'>('todas')
  const [selectedObra, setSelectedObra] = useState<Obra | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isShareSheetOpen, setIsShareSheetOpen] = useState(false)

  useEffect(() => {
    const needsUpdate = !obras || 
      obras.length !== 52 || 
      obras.some(obra => !obra.fecha_foto_actual && !obra.fecha_foto_anterior)
    
    if (needsUpdate) {
      const obrasWithDates = OBRAS_SEED.map((obra) => {
        const baseDate = new Date(obra.created_at)
        const daysOffset = Math.floor(Math.random() * 50) + 15
        const daysAnterior = Math.floor(Math.random() * 25) + 10
        
        const fechaAnterior = new Date(baseDate)
        fechaAnterior.setDate(fechaAnterior.getDate() + daysAnterior)
        
        const fechaActual = new Date(baseDate)
        fechaActual.setDate(fechaActual.getDate() + daysOffset)
        
        return {
          ...obra,
          fecha_foto_anterior: obra.foto_anterior_url ? fechaAnterior.toISOString().split('T')[0] : null,
          fecha_foto_actual: obra.foto_actual_url ? fechaActual.toISOString().split('T')[0] : null,
        }
      })
      setObras(obrasWithDates as Obra[])
    }
  }, [obras, setObras])

  const obrasData = obras || []
  const filteredObras = selectedType === 'todas' 
    ? obrasData 
    : obrasData.filter(obra => obra.tipo_obra === selectedType)

  const handleMarkerClick = (obra: Obra) => {
    setSelectedObra(obra)
    setIsDetailOpen(true)
  }

  const handleDetailClose = (open: boolean) => {
    setIsDetailOpen(open)
    if (!open) {
      setTimeout(() => setSelectedObra(null), 300)
    }
  }

  return (
    <>
      <Toaster position="top-center" />
      <div className="h-screen w-screen flex flex-col overflow-hidden">
        <Header />
        <FilterBar selectedType={selectedType} onTypeChange={setSelectedType} />
        <StatsBar selectedType={selectedType} />
        
        <div className="flex-1 mt-[178px] md:mt-[188px]">
          <MapView obras={filteredObras} onMarkerClick={handleMarkerClick} />
        </div>

        <ObraDetail 
          obra={selectedObra} 
          open={isDetailOpen} 
          onOpenChange={handleDetailClose}
        />

        <ShareFAB onClick={() => setIsShareSheetOpen(true)} />
        
        <ShareSheet 
          open={isShareSheetOpen} 
          onOpenChange={setIsShareSheetOpen}
        />
      </div>
    </>
  )
}

export default App