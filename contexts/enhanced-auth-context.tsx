import React, { createContext, useContext, useState, useEffect } from 'react'
import { useToast } from '@/hooks/use-toast'
import { useSupabase } from '@/contexts/supabase-context'

interface User {
  id: string
  email: string
  name: string
  role: 'super_admin' | 'admin' | 'manager'
  avatar_url?: string
  created_at: string
  last_login?: string
  can_manage_users?: boolean
  two_fa_enabled: boolean
}

interface EnhancedAuthContextType {
  user: User | null
  login: (userData: any) => void
  logout: () => void
  isLoading: boolean
  users: User[]
  createUser: (userData: CreateUserData) => Promise<boolean>
  deleteUser: (userId: string) => Promise<boolean>
  updateUserRole: (userId: string, role: User['role'], canManageUsers?: boolean) => Promise<boolean>
  resetPassword: (userId: string) => Promise<string>
}

interface CreateUserData {
  email: string
  name: string
  role: User['role']
  canManageUsers: boolean
  password?: string
}

const EnhancedAuthContext = createContext<EnhancedAuthContextType | undefined>(undefined)

export function EnhancedAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [users, setUsers] = useState<User[]>([])
  const { supabase } = useSupabase()
  const { toast } = useToast()

  useEffect(() => {
    // טעינת משתמש מה-localStorage
    const savedUser = localStorage.getItem('nightcare_supabase_user')
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser)
      setUser(parsedUser)
    }

    // טעינת רשימת משתמשים
    loadUsers()
    setIsLoading(false)
  }, [supabase])

  const loadUsers = async () => {
    if (!supabase) return

    const { data, error } = await supabase
      .from('admin_users')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setUsers(data)
    }
  }

  const login = (userData: any) => {
    const userWithDefaults = {
      ...userData,
      last_login: new Date().toISOString()
    }
    
    setUser(userWithDefaults)
    localStorage.setItem('nightcare_supabase_user', JSON.stringify(userWithDefaults))
    
    toast({
      title: 'כניסה בהצלחה!',
      description: `ברוך הבא ${userWithDefaults.name}`
    })
  }

  const createUser = async (userData: CreateUserData): Promise<boolean> => {
    if (!user?.can_manage_users && user?.role !== 'super_admin') {
      toast({
        title: 'אין הרשאה',
        description: 'אין לך הרשאה ליצור משתמשים חדשים',
        variant: 'destructive'
      })
      return false
    }

    if (!supabase) {
      toast({
        title: 'שגיאת חיבור',
        description: 'בעיה בחיבור למסד הנתונים',
        variant: 'destructive'
      })
      return false
    }

    // בדיקה אם האימייל כבר קיים
    const { data: existingUser } = await supabase
      .from('admin_users')
      .select('email')
      .eq('email', userData.email)
      .single()

    if (existingUser) {
      toast({
        title: 'האימייל כבר קיים',
        description: 'משתמש עם אימייל זה כבר רשום במערכת',
        variant: 'destructive'
      })
      return false
    }

    // יצירת סיסמה אקראית אם לא סופקה
    const tempPassword = userData.password || Math.random().toString(36).slice(-8)

    const { error } = await supabase
      .from('admin_users')
      .insert({
        email: userData.email,
        name: userData.name,
        role: userData.role,
        password_hash: `temp_${tempPassword}`, // בפרודקשן נצפין עם bcrypt
        can_manage_users: userData.canManageUsers,
        two_fa_enabled: true,
        avatar_url: `https://avatar.iran.liara.run/public/${Math.random() > 0.5 ? 'boy' : 'girl'}`
      })

    if (error) {
      toast({
        title: 'שגיאה ביצירת משתמש',
        description: error.message,
        variant: 'destructive'
      })
      return false
    }

    await loadUsers()

    toast({
      title: 'משתמש נוצר בהצלחה!',
      description: `${userData.name} נוסף למערכת. סיסמה זמנית: ${tempPassword}`
    })

    return true
  }

  const deleteUser = async (userId: string): Promise<boolean> => {
    if (!user?.can_manage_users && user?.role !== 'super_admin') {
      toast({
        title: 'אין הרשאה',
        description: 'אין לך הרשאה למחוק משתמשים',
        variant: 'destructive'
      })
      return false
    }

    if (userId === user.id) {
      toast({
        title: 'לא ניתן למחוק',
        description: 'אי אפשר למחוק את עצמך',
        variant: 'destructive'
      })
      return false
    }

    if (!supabase) return false

    const { error } = await supabase
      .from('admin_users')
      .delete()
      .eq('id', userId)

    if (error) {
      toast({
        title: 'שגיאה במחיקת משתמש',
        description: error.message,
        variant: 'destructive'
      })
      return false
    }

    await loadUsers()

    toast({
      title: 'משתמש נמחק בהצלחה',
      description: 'המשתמש הוסר מהמערכת'
    })

    return true
  }

  const updateUserRole = async (userId: string, role: User['role'], canManageUsers = false): Promise<boolean> => {
    if (!user?.can_manage_users && user?.role !== 'super_admin') {
      toast({
        title: 'אין הרשאה',
        description: 'אין לך הרשאה לעדכן הרשאות משתמשים',
        variant: 'destructive'
      })
      return false
    }

    if (!supabase) return false

    const { error } = await supabase
      .from('admin_users')
      .update({ role, can_manage_users: canManageUsers })
      .eq('id', userId)

    if (error) {
      toast({
        title: 'שגיאה בעדכון הרשאות',
        description: error.message,
        variant: 'destructive'
      })
      return false
    }

    await loadUsers()

    toast({
      title: 'הרשאות עודכנו בהצלחה',
      description: 'הרשאות המשתמש עודכנו במערכת'
    })

    return true
  }

  const resetPassword = async (userId: string): Promise<string> => {
    if (!user?.can_manage_users && user?.role !== 'super_admin') {
      toast({
        title: 'אין הרשאה',
        description: 'אין לך הרשאה לאפס סיסמאות',
        variant: 'destructive'
      })
      return ''
    }

    const newPassword = Math.random().toString(36).slice(-8)

    if (supabase) {
      await supabase
        .from('admin_users')
        .update({ password_hash: `temp_${newPassword}` })
        .eq('id', userId)
    }

    toast({
      title: 'סיסמה אופסה בהצלחה',
      description: `הסיסמה החדשה: ${newPassword}`
    })

    return newPassword
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('nightcare_supabase_user')
    toast({
      title: 'התנתקת בהצלחה',
      description: 'להתראות!'
    })
  }

  return (
    <EnhancedAuthContext.Provider
      value={{
        user,
        login,
        logout,
        isLoading,
        users,
        createUser,
        deleteUser,
        updateUserRole,
        resetPassword
      }}
    >
      {children}
    </EnhancedAuthContext.Provider>
  )
}

export function useEnhancedAuth() {
  const context = useContext(EnhancedAuthContext)
  if (context === undefined) {
    throw new Error('useEnhancedAuth must be used within an EnhancedAuthProvider')
  }
  return context
}