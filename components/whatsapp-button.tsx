import {Button} from '@/components/ui/button'
import {MessageCircle} from 'lucide-react'

export function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('שלום! אני מעוניין/ת לקבל מידע נוסף על שירותי נייט-קר לשמירת לילה.')
    const phoneNumber = '972501234567' // החלף למספר הטלפון הנכון
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="fixed bottom-20 md:bottom-6 left-6 z-50">
      <Button
        onClick={handleWhatsAppClick}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
        size="icon"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
      <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-bounce">
        !
      </div>
    </div>
  )
}