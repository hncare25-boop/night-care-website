import {useEffect, useState} from 'react'
import {useAtom} from 'jotai'
import {staffAtom, familyRequestsAtom, notificationsAtom} from '@/atoms/data'

// ברגע שאתה מעתיק לפרויקט מקומי, תוכל לשנות את זה למפתחות שלך
const SUPABASE_URL = 'your-supabase-url'
const SUPABASE_ANON_KEY = 'your-supabase-anon-key'

interface SupabaseClient {
 isConnected: boolean
 staff: any[]
 familyRequests: any[]
 notifications: any[]
}

export const useSupabase = (): SupabaseClient & {
 addStaffMember: (staff: any) => Promise<void>
 addFamilyRequest: (request: any) => Promise<void>
 addNotification: (notification: any) => Promise<void>
 authenticateAdmin: (username: string, password: string) => Promise<boolean>
 loadData: () => Promise<void>
} => {
 const [isConnected, setIsConnected] = useState(false)
 const [staff, setStaff] = useAtom(staffAtom)
 const [familyRequests, setFamilyRequests] = useAtom(familyRequestsAtom)
 const [notifications, setNotifications] = useAtom(notificationsAtom)

 useEffect(() => {
  loadDemoData()
 }, [])

 const loadDemoData = () => {
  // נתוני דוגמה למקרה שאין חיבור לSupabase
  const demoStaff = [
   {
    id: '1',
    fullName: "אהובה טונג'י",
    phone: '050-1234567',
    email: 'ahava@example.com',
    age: 66,
    isCertified: true,
    experienceYears: 40,
    specialization: 'כירורגיה',
    availability: ['לילות חול', 'סופי שבוע'],
    description: 'אחות כירורגית מוסמכת, פנסיונרית בת 66 בעלת ניסיון רב שנים במחלקה כירורגית.',
    rating: 4.8,
    reviewsCount: 23,
    reviews: [],
    totalHours: 184,
    createdAt: new Date('2024-01-15')
   }
  ]

  setStaff(demoStaff)
  setFamilyRequests([])
  setNotifications([])
  setIsConnected(true) // סימולציה של חיבור
 }

 const addStaffMember = async (staffMember: any) => {
  try {
   const newStaff = {
    ...staffMember,
    rating: 5.0,
    reviewsCount: 0,
    reviews: [],
    totalHours: 0,
    createdAt: new Date()
   }
   
   setStaff(prev => [...prev, newStaff])

   // הוספת התראה
   await addNotification({
    type: 'staff_joined',
    title: 'חבר צוות חדש הצטרף',
    message: `${staffMember.fullName} הצטרף לצוות השמירה`
   })

   console.log('חבר צוות חדש נוסף:', staffMember.fullName)
  } catch (error) {
   console.error('שגיאה בהוספת צוות:', error)
   throw error
  }
 }

 const addFamilyRequest = async (request: any) => {
  try {
   const newRequest = {
    ...request,
    status: 'pending',
    createdAt: new Date()
   }
   
   setFamilyRequests(prev => [...prev, newRequest])

   // הוספת התראה
   await addNotification({
    type: 'new_request',
    title: 'בקשה חדשה התקבלה',
    message: `משפחת ${request.contactName} ביקשה שמירה ב${request.hospital}`
   })

   console.log('בקשה חדשה נוספה:', request.contactName)
  } catch (error) {
   console.error('שגיאה בהוספת בקשה:', error)
   throw error
  }
 }

 const addNotification = async (notification: any) => {
  try {
   const newNotification = {
    ...notification,
    id: Date.now().toString(),
    read: false,
    timestamp: new Date()
   }
   
   setNotifications(prev => [newNotification, ...prev])
  } catch (error) {
   console.error('שגיאה בהוספת התראה:', error)
  }
 }

 const authenticateAdmin = async (username: string, password: string): Promise<boolean> => {
  try {
   // בדיקה פשוטה לדוגמה
   return username === 'Ahuva' && password === 'Aa!23456'
  } catch (error) {
   console.error('שגיאה באימות מנהל:', error)
   return false
  }
 }

 const loadData = async () => {
  loadDemoData()
 }

 return {
  isConnected,
  staff,
  familyRequests,
  notifications,
  addStaffMember,
  addFamilyRequest,
  addNotification,
  authenticateAdmin,
  loadData
 }
}