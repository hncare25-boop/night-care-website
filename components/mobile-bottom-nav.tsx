import {Button} from '@/components/ui/button'
import {Users, Calendar, Bell, Eye} from 'lucide-react'

interface MobileBottomNavProps {
  onStaffForm: () => void
  onFamilyForm: () => void
  onStaffList: () => void
  onNotifications: () => void
  unreadCount: number
}

export function MobileBottomNav({onStaffForm, onFamilyForm, onStaffList, onNotifications, unreadCount}: MobileBottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:hidden z-40">
      <div className="grid grid-cols-4 gap-2">
        <Button variant="ghost" size="sm" onClick={onStaffForm} className="flex flex-col gap-1 h-auto py-2">
          <Users className="w-5 h-5" />
          <span className="text-xs">הצטרף</span>
        </Button>
        
        <Button variant="ghost" size="sm" onClick={onFamilyForm} className="flex flex-col gap-1 h-auto py-2">
          <Calendar className="w-5 h-5" />
          <span className="text-xs">בקש שמירה</span>
        </Button>
        
        <Button variant="ghost" size="sm" onClick={onStaffList} className="flex flex-col gap-1 h-auto py-2">
          <Eye className="w-5 h-5" />
          <span className="text-xs">צוות</span>
        </Button>
        
        <Button variant="ghost" size="sm" onClick={onNotifications} className="flex flex-col gap-1 h-auto py-2 relative">
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
          <span className="text-xs">התראות</span>
        </Button>
      </div>
    </div>
  )
}