import { WhatsappLogo } from '@phosphor-icons/react/dist/icons/WhatsappLogo'
import { Link as LinkIcon } from '@phosphor-icons/react/dist/icons/Link'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet'
import { toast } from 'sonner'

interface ShareSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DEFAULT_SHARE_URL = 'https://porkyobras.com'

const WHATSAPP_MESSAGE = `📍 Obras en Lima, resumidas en 20 segundos:
• +60 Hospitales de la Solidaridad
• 600,000 con agua de emergencia
• 4,000 motos para la Policía

Ver el mapa aquí 👉 ${DEFAULT_SHARE_URL}`

export function ShareSheet({ open, onOpenChange }: ShareSheetProps) {
  const handleShareWhatsApp = () => {
    const encodedMessage = encodeURIComponent(WHATSAPP_MESSAGE)
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(DEFAULT_SHARE_URL)
      toast.success('Enlace copiado')
    } catch (error) {
      toast.error('Error al copiar enlace')
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent 
        side="bottom" 
        className="rounded-t-2xl p-6 pb-8"
      >
        <SheetHeader className="text-left p-0 gap-2">
          <SheetTitle className="text-xl">Compartir</SheetTitle>
          <SheetDescription className="text-base">
            Comparte un resumen y el link del mapa.
          </SheetDescription>
        </SheetHeader>
        
        <div className="flex flex-col gap-3 mt-6">
          <Button
            onClick={handleShareWhatsApp}
            className="w-full h-14 text-base gap-3 bg-[#25D366] hover:bg-[#20BA5A] text-white"
            size="lg"
          >
            <WhatsappLogo size={28} weight="fill" />
            Compartir por WhatsApp
          </Button>
          
          <Button
            onClick={handleCopyLink}
            variant="outline"
            className="w-full h-14 text-base gap-3"
            size="lg"
          >
            <LinkIcon size={24} weight="bold" />
            Copiar enlace
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  )
}
