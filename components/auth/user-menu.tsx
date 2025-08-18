import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useAuth } from '@/contexts/auth-context'
import { LogOut, User, Settings, Shield } from 'lucide-react'

export function UserMenu() {
  const { user, logout } = useAuth()
  const [showMenu, setShowMenu] = useState(false)

  if (!user) return null

  const getRoleDisplay = (role: string) => {
    switch (role) {
      case 'super_admin': return '👑 מנהל ראשי'
      case 'admin': return '👨‍💼 מנהל'
      case 'manager': return '👥 מנהל משמרות'
      default: return role
    }
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'super_admin': return 'bg-purple-100 text-purple-800'
      case 'admin': return 'bg-blue-100 text-blue-800'
      case 'manager': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="relative">
      <Button
        variant="ghost"
        onClick={() => setShowMenu(!showMenu)}
        className="flex items-center gap-2 p-2"
      >
        <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
          {user.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            <User className="w-4 h-4 text-white" />
          )}
        </div>
        <div className="hidden md:block text-right">
          <div className="text-sm font-medium">{user.name}</div>
          <div className="text-xs text-gray-500">{getRoleDisplay(user.role)}</div>
        </div>
      </Button>

      {showMenu && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowMenu(false)}
          />
          
          {/* Menu */}
          <Card className="absolute left-0 top-full mt-2 w-64 z-50 shadow-lg border-gray-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-gray-500">{user.email}</div>
                  <div className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${getRoleColor(user.role)}`}>
                    {getRoleDisplay(user.role)}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => setShowMenu(false)}
                >
                  <User className="w-4 h-4 ml-2" />
                  פרופיל אישי
                </Button>
                
                <Button
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => setShowMenu(false)}
                >
                  <Settings className="w-4 h-4 ml-2" />
                  הגדרות
                </Button>

                {user.role === 'super_admin' && (
                  <Button
                    variant="ghost"
                    className="w-full justify-start"
                    onClick={() => setShowMenu(false)}
                  >
                    <Shield className="w-4 h-4 ml-2" />
                    ניהול הרשאות
                  </Button>
                )}

                <hr className="my-2" />

                <Button
                  variant="ghost"
                  className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                  onClick={() => {
                    logout()
                    setShowMenu(false)
                  }}
                >
                  <LogOut className="w-4 h-4 ml-2" />
                  התנתק
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  )
}