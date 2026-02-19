import { WhatsappLogo } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

interface ShareFABProps {
  onClick: () => void
}

export function ShareFAB({ onClick }: ShareFABProps) {
  return (
    <Button
      onClick={onClick}
      aria-label="Compartir por WhatsApp"
      className="fixed bottom-[88px] right-4 z-[900] h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 bg-[#25D366] hover:bg-[#20BA5A] active:scale-95 text-white p-0 md:bottom-[88px] border-2 border-white"
      size="icon"
    >
      <WhatsappLogo size={32} weight="fill" />
    </Button>
  )
}
