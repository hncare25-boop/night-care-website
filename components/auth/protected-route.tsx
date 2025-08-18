import React from 'react'
import { useAuth } from '@/contexts/auth-context'
import { LoginForm } from './login-form'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'super_admin' | 'admin' | 'manager'
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">טוען...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginForm />
  }

  // בדיקת הרשאות
  if (requiredRole) {
    const roleHierarchy = {
      'super_admin': 3,
      'admin': 2, 
      'manager': 1
    }
    
    const userLevel = roleHierarchy[user.role]
    const requiredLevel = roleHierarchy[requiredRole]
    
    if (userLevel < requiredLevel) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex items-center justify-center p-4" dir="rtl">
          <div className="text-center">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-red-600 text-2xl">🚫</span>
            </div>
            <h2 className="text-2xl font-bold text-red-800 mb-2">אין הרשאה</h2>
            <p className="text-red-600 mb-4">אין לך הרשאה לגשת לדף זה</p>
            <p className="text-sm text-gray-500">רמת ההרשאה שלך: {user.role}</p>
            <p className="text-sm text-gray-500">נדרשת רמה: {requiredRole}</p>
          </div>
        </div>
      )
    }
  }

  return <>{children}</>
}