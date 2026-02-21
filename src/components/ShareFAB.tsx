import { WhatsappLogo } from '@phosphor-icons/react/dist/icons/WhatsappLogo'
import { Button } from '@/components/ui/button'

interface ShareFABProps {
  onClick: () => void
}

export function ShareFAB({ onClick }: ShareFABProps) {
  return (
    <button
      onClick={onClick}
      aria-label="Compartir por WhatsApp"
      className="fixed bottom-[88px] right-4 z-[900] h-16 w-16 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 bg-[#25D366] hover:bg-[#20BA5A] active:scale-95 text-white border-2 border-white flex items-center justify-center"
    >
      <WhatsappLogo size={28} weight="fill" />
    </button>
  )
}
