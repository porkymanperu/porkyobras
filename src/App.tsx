import { useState, useEffect, lazy, Suspense } from 'react'
import { Toaster } from 'sonner'
import { Header } from '@/components/Header'
import { FilterBar } from '@/components/FilterBar'
import { StatsBar } from '@/components/StatsBar'
import { MapView } from '@/components/MapView'
import { ShareFAB } from '@/components/ShareFAB'
import { AdminPage } from '@/pages/AdminPage'
import type { Obra, TipoObra } from '@/lib/types'

// Lazy-loaded components for better initial bundle size
const ObraDetail = lazy(() => import('@/components/ObraDetail').then(m => ({ default: m.ObraDetail })))
const ShareSheet = lazy(() => import('@/components/ShareSheet').then(m => ({ default: m.ShareSheet })))

function App() {
  const [currentPage, setCurrentPage] = useState<'map' | 'admin'>('map')
  const [obras, setObras] = useState<Obra[]>([])
  const [selectedType, setSelectedType] = useState<TipoObra | 'todas'>('todas')
  const [selectedObra, setSelectedObra] = useState<Obra | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isShareSheetOpen, setIsShareSheetOpen] = useState(false)

  // Check URL hash for admin page
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(window.location.hash === '#/admin' ? 'admin' : 'map')
    }
    window.addEventListener('hashchange', handleHashChange)
    handleHashChange()
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Dynamic import of data to reduce initial bundle size
  useEffect(() => {
    import('@/lib/seed-data').then(module => {
      setObras(module.OBRAS_SEED)
    })
  }, [])

  const obrasData = obras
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

  // Admin page only visible in development
  if (import.meta.env.DEV && currentPage === 'admin') {
    return <AdminPage />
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

        <Suspense fallback={null}>
          <ObraDetail 
            obra={selectedObra} 
            open={isDetailOpen} 
            onOpenChange={handleDetailClose}
          />
        </Suspense>

        <ShareFAB onClick={() => setIsShareSheetOpen(true)} />
        
        <Suspense fallback={null}>
          <ShareSheet 
            open={isShareSheetOpen} 
            onOpenChange={setIsShareSheetOpen}
          />
        </Suspense>
      </div>
    </>
  )
}

export default App
