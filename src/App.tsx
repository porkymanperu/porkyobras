import { useState, useEffect, lazy, Suspense } from 'react'
import { Toaster } from 'sonner'
import { List } from '@phosphor-icons/react'
import { Header } from '@/components/Header'
import { FilterBar } from '@/components/FilterBar'
import { StatsBar } from '@/components/StatsBar'
import { MapView } from '@/components/MapView'
import { ShareFAB } from '@/components/ShareFAB'
import { ObrasPanel } from '@/components/ObrasPanel'
import { Button } from '@/components/ui/button'
import { AdminPage } from '@/pages/AdminPage'
import type { Obra, TipoObra } from '@/lib/types'

// Lazy-loaded components for better initial bundle size
const ObraDetail = lazy(() => import('@/components/ObraDetail').then(m => ({ default: m.ObraDetail })))
const ShareSheet = lazy(() => import('@/components/ShareSheet').then(m => ({ default: m.ShareSheet })))

function App() {
  const [currentPage, setCurrentPage] = useState<'map' | 'admin'>('map')
  const [obras, setObras] = useState<Obra[]>([])
  const [selectedType, setSelectedType] = useState<TipoObra | 'todas'>('mega_obras')
  const [selectedObra, setSelectedObra] = useState<Obra | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [isShareSheetOpen, setIsShareSheetOpen] = useState(false)
  const [isObrasPanelOpen, setIsObrasPanelOpen] = useState(false)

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

  const handleObraPanelClick = (obra: Obra) => {
    setSelectedObra(obra)
    setIsDetailOpen(true)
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

        <ObrasPanel
          obras={obrasData}
          open={isObrasPanelOpen}
          onOpenChange={setIsObrasPanelOpen}
          onObraClick={handleObraPanelClick}
        />

        {!isObrasPanelOpen && (
          <Button
            onClick={() => setIsObrasPanelOpen(true)}
            aria-label="Abrir panel de obras"
            className="fixed bottom-[88px] left-4 z-[900] h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 bg-primary text-primary-foreground p-0 border-2 border-white"
            size="icon"
          >
            <List size={26} weight="bold" />
          </Button>
        )}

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
