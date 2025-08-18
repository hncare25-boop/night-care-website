import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Bell, User, Calendar, Star, Settings, MarkEmailRead} from 'lucide-react'
import {useAtom} from 'jotai'
import {notificationsAtom} from '@/atoms/data'

export function NotificationCenter() {
  const [notifications, setNotifications] = useAtom(notificationsAtom)

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? {...notification, read: true}
          : notification
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({...notification, read: true}))
    )
  }

  const getIconForType = (type: string) => {
    switch (type) {
      case 'new_request':
        return <Calendar className="w-5 h-5 text-blue-500" />
      case 'staff_joined':
        return <User className="w-5 h-5 text-green-500" />
      case 'review_added':
        return <Star className="w-5 h-5 text-yellow-500" />
      case 'request_matched':
        return <Bell className="w-5 h-5 text-purple-500" />
      case 'system':
        return <Settings className="w-5 h-5 text-gray-500" />
      default:
        return <Bell className="w-5 h-5 text-blue-500" />
    }
  }

  const unreadCount = notifications.filter(n => !n.read).length

  if (notifications.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <Bell className="w-16 h-16 mx-auto" />
        </div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">אין התראות עדיין</h3>
        <p className="text-gray-500">כשיהיו עדכונים חדשים, תראה אותם כאן</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-800">התראות ועדכונים</h3>
          <p className="text-gray-600">
            {unreadCount > 0 ? `${unreadCount} התראות חדשות` : 'כל ההתראות נקראו'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            <MarkEmailRead className="w-4 h-4 ml-2" />
            סמן הכל כנקרא
          </Button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((notification) => (
          <Card 
            key={notification.id} 
            className={`border-l-4 ${
              !notification.read 
                ? 'border-l-blue-500 bg-blue-50' 
                : 'border-l-gray-300 bg-white'
            } transition-colors`}
          >
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <div className="flex-shrink-0 mt-1">
                    {getIconForType(notification.type)}
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                      {notification.title}
                    </h4>
                    <p className={`text-sm mt-1 ${!notification.read ? 'text-gray-800' : 'text-gray-600'}`}>
                      {notification.message}
                    </p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>{new Date(notification.timestamp).toLocaleDateString('he-IL')}</span>
                      <span>{new Date(notification.timestamp).toLocaleTimeString('he-IL')}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!notification.read && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  )}
                  {!notification.read && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => markAsRead(notification.id)}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      סמן כנקרא
                    </Button>
                  )}
                </div>
              </div>
              {notification.actionUrl && (
                <div className="mt-3">
                  <Button variant="outline" size="sm">
                    צפה בפרטים
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {notifications.length > 5 && (
        <div className="text-center pt-4">
          <Button variant="outline">
            טען עוד התראות
          </Button>
        </div>
      )}
    </div>
  )
}