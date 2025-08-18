import {atom} from 'jotai'

export interface StaffMember {
 id: string
 fullName: string
 phone: string
 email: string
 age?: number
 isCertified: boolean
 experienceYears?: number
 specialization?: string
 availability: string[]
 description?: string
 imageUrl?: string
 rating: number
 reviewsCount: number
 reviews: Review[]
 totalHours: number
 createdAt: Date
}

export interface FamilyRequest {
 id: string
 contactName: string
 phone: string
 email: string
 hospital: string
 department: string
 patientCondition: string
 staffPreference: 'certified' | 'uncertified' | 'any'
 requestedDates: Date[]
 additionalInfo?: string
 status: 'pending' | 'matched' | 'completed' | 'cancelled'
 assignedStaffId?: string
 createdAt: Date
}

export interface Review {
 id: string
 staffId: string
 familyId: string
 rating: number
 comment: string
 date: Date
 helpful: number
}

export interface Notification {
 id: string
 type: 'new_request' | 'staff_joined' | 'review_added' | 'request_matched' | 'system'
 title: string
 message: string
 read: boolean
 timestamp: Date
 actionUrl?: string
}

export interface AdminStats {
 totalStaff: number
 totalRequests: number
 completedShifts: number
 averageRating: number
 monthlyGrowth: number
 activeUsers: number
}

// נתוני התחלה ריקים - יטענו מSupabase
export const staffAtom = atom<StaffMember[]>([])
export const familyRequestsAtom = atom<FamilyRequest[]>([])
export const notificationsAtom = atom<Notification[]>([])
export const adminModeAtom = atom<boolean>(false)
export const isLoggedInAtom = atom<boolean>(false)

// Computed atoms
export const adminStatsAtom = atom<AdminStats>(get => {
 const staff = get(staffAtom)
 const requests = get(familyRequestsAtom)

 const completedShifts = requests.filter(r => r.status === 'completed').length
 const totalRatings = staff.reduce((sum, s) => sum + s.rating * s.reviewsCount, 0)
 const totalReviews = staff.reduce((sum, s) => sum + s.reviewsCount, 0)
 const averageRating = totalReviews > 0 ? totalRatings / totalReviews : 0

 return {
  totalStaff: staff.length,
  totalRequests: requests.length,
  completedShifts,
  averageRating,
  monthlyGrowth: 15.2,
  activeUsers: staff.filter(s => s.totalHours > 0).length
 }
})