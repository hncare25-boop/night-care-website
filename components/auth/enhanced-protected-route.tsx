import type React from 'react'
import {useEnhancedAuth} from '@/contexts/enhanced-auth-context'

interface EnhancedProtectedRouteProps {
 children: React.ReactNode
 requiredRole?: 'super_admin' | 'admin' | 'manager'
}

export function EnhancedProtectedRoute({children, requiredRole}: EnhancedProtectedRouteProps) {
 const {user, isLoading} = useEnhancedAuth()

 if (isLoading) {
  return (
   <div className="flex items-center justify-center p-8">
    <div className="text-center">
     <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
     <p className="text-gray-600">טוען...</p>
    </div>
   </div>
  )
 }

 if (!user) {
  return (
   <div className="flex items-center justify-center p-8" dir="rtl">
    <div className="text-center">
     <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <span className="text-red-600 text-2xl">🚫</span>
     </div>
     <h2 className="text-2xl font-bold text-red-800 mb-2">נדרשת כניסה</h2>
     <p className="text-red-600 mb-4">יש להתחבר כדי לגשת לדשבורד המנהלים</p>
     <div className="bg-blue-50 p-3 rounded-lg mt-4 text-sm text-blue-700">🔐 דשבורד מוגן עם Supabase ו-2FA</div>
    </div>
   </div>
  )
 }

 // בדיקת הרשאות
 if (requiredRole) {
  const roleHierarchy = {
   super_admin: 3,
   admin: 2,
   manager: 1
  }

  const userLevel = roleHierarchy[user.role]
  const requiredLevel = roleHierarchy[requiredRole]

  if (userLevel < requiredLevel) {
   return (
    <div className="flex items-center justify-center p-8" dir="rtl">
     <div className="text-center">
      <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
       <span className="text-red-600 text-2xl">🚫</span>
      </div>
      <h2 className="text-2xl font-bold text-red-800 mb-2">אין הרשאה</h2>
      <p className="text-red-600 mb-4">אין לך הרשאה לגשת לדף זה</p>
      <p className="text-sm text-gray-500">רמת ההרשאה שלך: {user.role}</p>
      <p className="text-sm text-gray-500">נדרשת רמה: {requiredRole}</p>
      <div className="bg-blue-50 p-3 rounded-lg mt-4 text-sm text-blue-700">🔐 הדף מוגן עם Supabase ו-2FA</div>
     </div>
    </div>
   )
  }
 }

 return <>{children}</>
}