import type React from 'react'
import {createContext, useContext, useState, useEffect} from 'react'
import {useToast} from '@/hooks/use-toast'

interface User {
 id: string
 email: string
 name: string
 role: 'super_admin' | 'admin' | 'manager'
 avatar?: string
 createdAt: string
 lastLogin?: string
 canManageUsers?: boolean
}

interface AuthContextType {
 user: User | null
 login: (email: string, password: string) => Promise<boolean>
 loginWithGoogle: () => Promise<boolean>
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
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// מנהל ראשי מוגדר מראש
const SUPER_ADMIN = {
 id: 'super_admin_1',
 email: 'aviv20gil@gmail.com',
 password: 'Dp9!4302',
 name: 'אביב גיל',
 role: 'super_admin' as const,
 avatar: 'https://avatar.iran.liara.run/public/boy',
 createdAt: '2024-01-01T00:00:00Z',
 canManageUsers: true
}

// משתמשי דמו נוספים
const DEMO_USERS = [
 {
  id: '2',
  email: 'manager@nightcare.co.il',
  password: 'manager123',
  name: 'שרה כהן',
  role: 'admin' as const,
  avatar: 'https://avatar.iran.liara.run/public/girl',
  createdAt: '2024-02-01T00:00:00Z',
  canManageUsers: false
 },
 {
  id: '3',
  email: 'shift@nightcare.co.il',
  password: 'shift123',
  name: 'דוד לוי',
  role: 'manager' as const,
  avatar: 'https://avatar.iran.liara.run/public/boy',
  createdAt: '2024-03-01T00:00:00Z',
  canManageUsers: false
 }
]

// צירוף כל המשתמשים
const ALL_USERS = [SUPER_ADMIN, ...DEMO_USERS]

export function AuthProvider({children}: {children: React.ReactNode}) {
 const [user, setUser] = useState<User | null>(null)
 const [isLoading, setIsLoading] = useState(true)
 const [users, setUsers] = useState<User[]>([])
 const {toast} = useToast()

 useEffect(() => {
  // טעינת משתמשים מה-localStorage
  const savedUsers = localStorage.getItem('nightcare_users')
  if (savedUsers) {
   setUsers(JSON.parse(savedUsers))
  } else {
   // אם אין משתמשים שמורים, נשתמש במשתמשי הדמו
   const usersWithoutPasswords = ALL_USERS.map(u => {
    const {password, ...userWithoutPassword} = u
    return userWithoutPassword as User
   })
   setUsers(usersWithoutPasswords)
   localStorage.setItem('nightcare_users', JSON.stringify(usersWithoutPasswords))
  }

  // בדיקה אם יש משתמש מחובר
  const savedUser = localStorage.getItem('nightcare_user')
  if (savedUser) {
   const parsedUser = JSON.parse(savedUser)
   // עדכון זמן כניסה אחרון
   parsedUser.lastLogin = new Date().toISOString()
   setUser(parsedUser)
   localStorage.setItem('nightcare_user', JSON.stringify(parsedUser))
  }
  setIsLoading(false)
 }, [])

 const login = async (email: string, password: string): Promise<boolean> => {
  setIsLoading(true)

  // חיפוש המשתמש במשתמשי הדמו (עם סיסמאות)
  const foundUser = ALL_USERS.find(u => u.email === email && u.password === password)

  if (foundUser) {
   const userWithoutPassword = {
    id: foundUser.id,
    email: foundUser.email,
    name: foundUser.name,
    role: foundUser.role,
    avatar: foundUser.avatar,
    createdAt: foundUser.createdAt,
    lastLogin: new Date().toISOString(),
    canManageUsers: foundUser.canManageUsers
   }

   setUser(userWithoutPassword)
   localStorage.setItem('nightcare_user', JSON.stringify(userWithoutPassword))
   
   // עדכון זמן כניסה אחרון ברשימת המשתמשים
   const updatedUsers = users.map(u => 
    u.id === foundUser.id ? {...u, lastLogin: userWithoutPassword.lastLogin} : u
   )
   setUsers(updatedUsers)
   localStorage.setItem('nightcare_users', JSON.stringify(updatedUsers))
   
   toast({
    title: 'כניסה בהצלחה!',
    description: `ברוך הבא ${userWithoutPassword.name}`,
   })
   
   setIsLoading(false)
   return true
  }

  setIsLoading(false)
  return false
 }

 const loginWithGoogle = async (): Promise<boolean> => {
  setIsLoading(true)

  // דמי כניסה עם Google
  await new Promise(resolve => setTimeout(resolve, 1500))

  const googleUser = {
   id: `google_${Date.now()}`,
   email: 'user@gmail.com',
   name: 'משתמש Google',
   role: 'admin' as const,
   avatar: 'https://avatar.iran.liara.run/public/boy',
   createdAt: new Date().toISOString(),
   lastLogin: new Date().toISOString(),
   canManageUsers: false
  }

  setUser(googleUser)
  localStorage.setItem('nightcare_user', JSON.stringify(googleUser))
  setIsLoading(false)
  return true
 }

 const createUser = async (userData: CreateUserData): Promise<boolean> => {
  if (!user?.canManageUsers && user?.role !== 'super_admin') {
   toast({
    title: 'אין הרשאה',
    description: 'אין לך הרשאה ליצור משתמשים חדשים',
    variant: 'destructive'
   })
   return false
  }

  // בדיקה אם האימייל כבר קיים
  if (users.some(u => u.email === userData.email)) {
   toast({
    title: 'האימייל כבר קיים',
    description: 'משתמש עם אימייל זה כבר רשום במערכת',
    variant: 'destructive'
   })
   return false
  }

  const newUser: User = {
   id: `user_${Date.now()}`,
   email: userData.email,
   name: userData.name,
   role: userData.role,
   avatar: `https://avatar.iran.liara.run/public/${Math.random() > 0.5 ? 'boy' : 'girl'}`,
   createdAt: new Date().toISOString(),
   canManageUsers: userData.canManageUsers
  }

  const updatedUsers = [...users, newUser]
  setUsers(updatedUsers)
  localStorage.setItem('nightcare_users', JSON.stringify(updatedUsers))

  toast({
   title: 'משתמש נוצר בהצלחה!',
   description: `${newUser.name} נוסף למערכת עם הרשאת ${newUser.role}`,
  })

  return true
 }

 const deleteUser = async (userId: string): Promise<boolean> => {
  if (!user?.canManageUsers && user?.role !== 'super_admin') {
   toast({
    title: 'אין הרשאה',
    description: 'אין לך הרשאה למחוק משתמשים',
    variant: 'destructive'
   })
   return false
  }

  // אי אפשר למחוק את עצמך
  if (userId === user.id) {
   toast({
    title: 'לא ניתן למחוק',
    description: 'אי אפשר למחוק את עצמך',
    variant: 'destructive'
   })
   return false
  }

  // אי אפשר למחוק את המנהל הראשי
  if (userId === 'super_admin_1') {
   toast({
    title: 'לא ניתן למחוק',
    description: 'אי אפשר למחוק את המנהל הראשי',
    variant: 'destructive'
   })
   return false
  }

  const updatedUsers = users.filter(u => u.id !== userId)
  setUsers(updatedUsers)
  localStorage.setItem('nightcare_users', JSON.stringify(updatedUsers))

  toast({
   title: 'משתמש נמחק בהצלחה',
   description: 'המשתמש הוסר מהמערכת',
  })

  return true
 }

 const updateUserRole = async (userId: string, role: User['role'], canManageUsers: boolean = false): Promise<boolean> => {
  if (!user?.canManageUsers && user?.role !== 'super_admin') {
   toast({
    title: 'אין הרשאה',
    description: 'אין לך הרשאה לעדכן הרשאות משתמשים',
    variant: 'destructive'
   })
   return false
  }

  const updatedUsers = users.map(u => 
   u.id === userId ? {...u, role, canManageUsers} : u
  )
  setUsers(updatedUsers)
  localStorage.setItem('nightcare_users', JSON.stringify(updatedUsers))

  toast({
   title: 'הרשאות עודכנו בהצלחה',
   description: 'הרשאות המשתמש עודכנו במערכת',
  })

  return true
 }

 const resetPassword = async (userId: string): Promise<string> => {
  if (!user?.canManageUsers && user?.role !== 'super_admin') {
   toast({
    title: 'אין הרשאה',
    description: 'אין לך הרשאה לאפס סיסמאות',
    variant: 'destructive'
   })
   return ''
  }

  const newPassword = Math.random().toString(36).slice(-8)
  
  toast({
   title: 'סיסמה אופסה בהצלחה',
   description: `הסיסמה החדשה: ${newPassword}`,
  })

  return newPassword
 }

 const logout = () => {
  setUser(null)
  localStorage.removeItem('nightcare_user')
  toast({
   title: 'התנתקת בהצלחה',
   description: 'להתראות!',
  })
 }

 return (
  <AuthContext.Provider
   value={{
    user,
    login,
    loginWithGoogle,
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
  </AuthContext.Provider>
 )
}

export function useAuth() {
 const context = useContext(AuthContext)
 if (context === undefined) {
  throw new Error('useAuth must be used within an AuthProvider')
 }
 return context
}