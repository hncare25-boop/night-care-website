import {useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import {Badge} from '@/components/ui/badge'
import {useToast} from '@/hooks/use-toast'
import {UserManagement} from '@/components/admin/user-management'
import {useAuth} from '@/contexts/auth-context'
import {Users, UserCheck, Calendar, Clock, Star, TrendingUp, Search, Filter, BarChart3, PieChart, Activity, CheckCircle, AlertCircle, Phone, Mail, MapPin, Briefcase, Award, Settings} from 'lucide-react'

// דמי נתונים לצוות
const mockStaff = [
 {
  id: 1,
  name: "אהובה טונג'י",
  phone: '052-1234567',
  email: 'ahava@example.com',
  age: 66,
  isCertified: true,
  experienceYears: 40,
  specialization: 'כירורגיה',
  availability: ['לילות חול', 'לילות סופ"ש'],
  status: 'זמינה',
  rating: 4.8,
  completedShifts: 184,
  joinDate: '2024-01-15'
 },
 {
  id: 2,
  name: 'מרים כהן',
  phone: '053-9876543',
  email: 'miriam@example.com',
  age: 45,
  isCertified: true,
  experienceYears: 20,
  specialization: 'פנימית',
  availability: ['לילות חול'],
  status: 'עובדת',
  rating: 4.6,
  completedShifts: 92,
  joinDate: '2024-02-01'
 },
 {
  id: 3,
  name: 'יוסי לוי',
  phone: '054-5555555',
  email: 'yossi@example.com',
  age: 28,
  isCertified: false,
  experienceYears: 0,
  specialization: '',
  availability: ['גמיש'],
  status: 'זמין',
  rating: 4.2,
  completedShifts: 15,
  joinDate: '2024-03-10'
 }
]

// דמי נתונים לבקשות
const mockRequests = [
 {
  id: 1,
  contactName: 'דוד ישראלי',
  phone: '050-1111111',
  email: 'david@example.com',
  hospital: 'איכילוב',
  department: 'כירורגיה',
  patientCondition: 'אחרי ניתוח לב, דרוש ניטור צמוד',
  staffPreference: 'certified',
  requestedDates: ['2024-12-25', '2024-12-26'],
  status: 'pending',
  priority: 'גבוהה',
  createdAt: '2024-12-20',
  assignedStaff: null
 },
 {
  id: 2,
  contactName: 'שרה לוי',
  phone: '051-2222222',
  email: 'sara@example.com',
  hospital: 'הדסה',
  department: 'פנימית',
  patientCondition: 'מטופל קשיש זקוק לעזרה בסיסית',
  staffPreference: 'any',
  requestedDates: ['2024-12-24'],
  status: 'approved',
  priority: 'בינונית',
  createdAt: '2024-12-18',
  assignedStaff: 'מרים כהן'
 },
 {
  id: 3,
  contactName: 'רחל אברהם',
  phone: '052-3333333',
  email: 'rachel@example.com',
  hospital: 'שיבא',
  department: 'ילדים',
  patientCondition: 'ילד בן 8 אחרי ניתוח',
  staffPreference: 'certified',
  requestedDates: ['2024-12-23'],
  status: 'completed',
  priority: 'גבוהה',
  createdAt: '2024-12-15',
  assignedStaff: "אהובה טונג'י"
 }
]

export function AdminDashboard() {
 const [searchStaff, setSearchStaff] = useState('')
 const [searchRequests, setSearchRequests] = useState('')
 const [filterStatus, setFilterStatus] = useState('all')
 const {toast} = useToast()
 const {user} = useAuth()

 const stats = {
  totalStaff: mockStaff.length,
  activeStaff: mockStaff.filter(s => s.status === 'זמינה' || s.status === 'זמין').length,
  totalRequests: mockRequests.length,
  pendingRequests: mockRequests.filter(r => r.status === 'pending').length,
  approvedRequests: mockRequests.filter(r => r.status === 'approved').length,
  completedShifts: mockStaff.reduce((sum, staff) => sum + staff.completedShifts, 0),
  averageRating: (mockStaff.reduce((sum, staff) => sum + staff.rating, 0) / mockStaff.length).toFixed(1),
  revenue: 45000
 }

 const filteredStaff = mockStaff.filter(staff => staff.name.includes(searchStaff) || staff.specialization.includes(searchStaff))

 const filteredRequests = mockRequests.filter(request => {
  const matchesSearch = request.contactName.includes(searchRequests) || request.hospital.includes(searchRequests)
  const matchesStatus = filterStatus === 'all' || request.status === filterStatus
  return matchesSearch && matchesStatus
 })

 const handleStatusChange = (requestId: number, newStatus: string) => {
  toast({
   title: 'סטטוס עודכן',
   description: `הבקשה מספר ${requestId} עודכנה בהצלחה`
  })
 }

 const getStatusBadge = (status: string) => {
  const statusConfig = {
   pending: {color: 'bg-yellow-100 text-yellow-800', text: 'ממתינה'},
   approved: {color: 'bg-blue-100 text-blue-800', text: 'אושרה'},
   active: {color: 'bg-green-100 text-green-800', text: 'פעילה'},
   completed: {color: 'bg-gray-100 text-gray-800', text: 'הושלמה'},
   cancelled: {color: 'bg-red-100 text-red-800', text: 'בוטלה'}
  }
  const config = statusConfig[status] || statusConfig.pending
  return <Badge className={config.color}>{config.text}</Badge>
 }

 const getPriorityBadge = (priority: string) => {
  const priorityConfig = {
   גבוהה: {color: 'bg-red-100 text-red-800', icon: AlertCircle},
   בינונית: {color: 'bg-yellow-100 text-yellow-800', icon: Clock},
   נמוכה: {color: 'bg-green-100 text-green-800', icon: CheckCircle}
  }
  const config = priorityConfig[priority] || priorityConfig.בינונית
  const Icon = config.icon
  return (
   <Badge className={`${config.color} flex items-center gap-1`}>
    <Icon className="w-3 h-3" />
    {priority}
   </Badge>
  )
 }

 return (
  <div className="p-6 space-y-6">
   {/* הודעת ברוכים הבאים */}
   <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
    <div className="flex items-center gap-3">
     <Settings className="w-6 h-6 text-blue-600" />
     <div>
      <h3 className="font-semibold text-blue-800">ברוך הבא לדשבורד המנהלים!</h3>
      <p className="text-blue-600 text-sm">משתמש: <strong>{user?.name}</strong> | הרשאה: <strong>{user?.role === 'super_admin' ? 'מנהל ראשי' : user?.role === 'admin' ? 'מנהל' : 'מנהל משמרות'}</strong></p>
     </div>
    </div>
   </div>

   {/* סטטיסטיקות כלליות */}
   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    <Card>
     <CardContent className="p-4">
      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm text-gray-600">סה"כ צוות</p>
        <p className="text-2xl font-bold text-blue-600">{stats.totalStaff}</p>
       </div>
       <Users className="w-8 h-8 text-blue-600" />
      </div>
     </CardContent>
    </Card>

    <Card>
     <CardContent className="p-4">
      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm text-gray-600">בקשות פעילות</p>
        <p className="text-2xl font-bold text-orange-600">{stats.pendingRequests}</p>
       </div>
       <Calendar className="w-8 h-8 text-orange-600" />
      </div>
     </CardContent>
    </Card>

    <Card>
     <CardContent className="p-4">
      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm text-gray-600">משמרות שהושלמו</p>
        <p className="text-2xl font-bold text-green-600">{stats.completedShifts}</p>
       </div>
       <CheckCircle className="w-8 h-8 text-green-600" />
      </div>
     </CardContent>
    </Card>

    <Card>
     <CardContent className="p-4">
      <div className="flex items-center justify-between">
       <div>
        <p className="text-sm text-gray-600">דירוג ממוצע</p>
        <p className="text-2xl font-bold text-yellow-600">{stats.averageRating}⭐</p>
       </div>
       <Star className="w-8 h-8 text-yellow-600" />
      </div>
     </CardContent>
    </Card>
   </div>

   {/* טאבים ראשיים */}
   <Tabs defaultValue="overview" className="w-full">
    <TabsList className="grid w-full grid-cols-5">
     <TabsTrigger value="overview">סקירה כללית</TabsTrigger>
     <TabsTrigger value="staff">ניהול צוות</TabsTrigger>
     <TabsTrigger value="requests">ניהול בקשות</TabsTrigger>
     <TabsTrigger value="users">ניהול משתמשים</TabsTrigger>
     <TabsTrigger value="reports">דוחות</TabsTrigger>
    </TabsList>

    {/* סקירה כללית */}
    <TabsContent value="overview" className="space-y-6">
     <div className="grid md:grid-cols-2 gap-6">
      <Card>
       <CardHeader>
        <CardTitle className="flex items-center gap-2">
         <Activity className="w-5 h-5" />
         פעילות אחרונה
        </CardTitle>
       </CardHeader>
       <CardContent className="space-y-4">
        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
         <CheckCircle className="w-5 h-5 text-green-600" />
         <div>
          <p className="font-medium">משמרת הושלמה</p>
          <p className="text-sm text-gray-600">אהובה טונג'י - איכילוב</p>
         </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
         <UserCheck className="w-5 h-5 text-blue-600" />
         <div>
          <p className="font-medium">בקשה אושרה</p>
          <p className="text-sm text-gray-600">שרה לוי - הדסה</p>
         </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
         <Clock className="w-5 h-5 text-yellow-600" />
         <div>
          <p className="font-medium">בקשה חדשה</p>
          <p className="text-sm text-gray-600">דוד ישראלי - איכילוב</p>
         </div>
        </div>
       </CardContent>
      </Card>

      <Card>
       <CardHeader>
        <CardTitle className="flex items-center gap-2">
         <TrendingUp className="w-5 h-5" />
         מגמות השבוע
        </CardTitle>
       </CardHeader>
       <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
         <span>בקשות חדשות</span>
         <span className="text-green-600 font-semibold">+23%</span>
        </div>

        <div className="flex justify-between items-center">
         <span>שביעות רצון</span>
         <span className="text-green-600 font-semibold">4.8/5</span>
        </div>

        <div className="flex justify-between items-center">
         <span>זמני תגובה</span>
         <span className="text-yellow-600 font-semibold">2.3 שעות</span>
        </div>

        <div className="flex justify-between items-center">
         <span>הכנסות החודש</span>
         <span className="text-green-600 font-semibold">₪{stats.revenue.toLocaleString()}</span>
        </div>
       </CardContent>
      </Card>
     </div>
    </TabsContent>

    {/* ניהול צוות */}
    <TabsContent value="staff" className="space-y-6">
     <div className="flex gap-4 items-center">
      <div className="relative flex-1">
       <Search className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
       <Input placeholder="חיפוש צוות..." value={searchStaff} onChange={e => setSearchStaff(e.target.value)} className="pr-10" />
      </div>
      <Button variant="outline">
       <Filter className="w-4 h-4 ml-2" />
       סינון
      </Button>
     </div>

     <div className="grid gap-4">
      {filteredStaff.map(staff => (
       <Card key={staff.id} className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
         <div className="flex items-start justify-between">
          <div className="flex items-start gap-4">
           <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">{staff.name.charAt(0)}</span>
           </div>

           <div className="space-y-2">
            <div className="flex items-center gap-3">
             <h3 className="text-lg font-semibold">{staff.name}</h3>
             {staff.isCertified && (
              <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1">
               <Award className="w-3 h-3" />
               מוסמכת
              </Badge>
             )}
             <Badge className={staff.status === 'זמינה' || staff.status === 'זמין' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>{staff.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
             <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              {staff.phone}
             </div>
             <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {staff.email}
             </div>
             {staff.specialization && (
              <div className="flex items-center gap-2">
               <Briefcase className="w-4 h-4" />
               {staff.specialization}
              </div>
             )}
             <div className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              {staff.rating} ({staff.completedShifts} משמרות)
             </div>
            </div>

            <div className="flex flex-wrap gap-1 mt-2">
             {staff.availability.map(avail => (
              <Badge key={avail} variant="outline" className="text-xs">
               {avail}
              </Badge>
             ))}
            </div>
           </div>
          </div>

          <div className="flex gap-2">
           <Button size="sm" variant="outline">
            עריכה
           </Button>
           <Button size="sm" variant="outline">
            הודעה
           </Button>
          </div>
         </div>
        </CardContent>
       </Card>
      ))}
     </div>
    </TabsContent>

    {/* ניהול בקשות */}
    <TabsContent value="requests" className="space-y-6">
     <div className="flex gap-4 items-center">
      <div className="relative flex-1">
       <Search className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
       <Input placeholder="חיפוש בקשות..." value={searchRequests} onChange={e => setSearchRequests(e.target.value)} className="pr-10" />
      </div>
      <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="px-3 py-2 border rounded-md">
       <option value="all">כל הסטטוסים</option>
       <option value="pending">ממתינות</option>
       <option value="approved">מאושרות</option>
       <option value="completed">הושלמו</option>
      </select>
     </div>

     <div className="grid gap-4">
      {filteredRequests.map(request => (
       <Card key={request.id} className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
         <div className="flex items-start justify-between mb-4">
          <div className="space-y-2">
           <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold">{request.contactName}</h3>
            {getStatusBadge(request.status)}
            {getPriorityBadge(request.priority)}
           </div>

           <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2">
             <Phone className="w-4 h-4" />
             {request.phone}
            </div>
            <div className="flex items-center gap-2">
             <Mail className="w-4 h-4" />
             {request.email}
            </div>
            <div className="flex items-center gap-2">
             <MapPin className="w-4 h-4" />
             {request.hospital} - {request.department}
            </div>
            <div className="flex items-center gap-2">
             <Calendar className="w-4 h-4" />
             {request.requestedDates.join(', ')}
            </div>
           </div>

           <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
            <strong>מצב המטופל:</strong> {request.patientCondition}
           </p>

           {request.assignedStaff && (
            <p className="text-sm text-green-700 bg-green-50 p-2 rounded flex items-center gap-2">
             <UserCheck className="w-4 h-4" />
             <strong>שויך ל:</strong> {request.assignedStaff}
            </p>
           )}
          </div>

          <div className="flex flex-col gap-2">
           {request.status === 'pending' && (
            <>
             <Button size="sm" onClick={() => handleStatusChange(request.id, 'approved')} className="bg-green-600 hover:bg-green-700">
              אשר
             </Button>
             <Button size="sm" variant="outline">
              הקצה צוות
             </Button>
            </>
           )}
           {request.status === 'approved' && (
            <Button size="sm" onClick={() => handleStatusChange(request.id, 'active')} className="bg-blue-600 hover:bg-blue-700">
             הפעל
            </Button>
           )}
           {request.status === 'active' && (
            <Button size="sm" onClick={() => handleStatusChange(request.id, 'completed')} className="bg-gray-600 hover:bg-gray-700">
             סיים
            </Button>
           )}
           <Button size="sm" variant="outline">
            פרטים
           </Button>
          </div>
         </div>
        </CardContent>
       </Card>
      ))}
     </div>
    </TabsContent>

    {/* ניהול משתמשים */}
    <TabsContent value="users">
     <UserManagement />
    </TabsContent>

    {/* דוחות */}
    <TabsContent value="reports" className="space-y-6">
     <div className="grid md:grid-cols-2 gap-6">
      <Card>
       <CardHeader>
        <CardTitle className="flex items-center gap-2">
         <BarChart3 className="w-5 h-5" />
         ביצועים חודשיים
        </CardTitle>
       </CardHeader>
       <CardContent className="space-y-4">
        <div className="space-y-3">
         <div className="flex justify-between items-center">
          <span>בקשות שהתקבלו</span>
          <span className="font-semibold">87</span>
         </div>
         <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full" style={{width: '87%'}} />
         </div>
        </div>

        <div className="space-y-3">
         <div className="flex justify-between items-center">
          <span>בקשות שאושרו</span>
          <span className="font-semibold">73</span>
         </div>
         <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-green-600 h-2 rounded-full" style={{width: '84%'}} />
         </div>
        </div>

        <div className="space-y-3">
         <div className="flex justify-between items-center">
          <span>משמרות שהושלמו</span>
          <span className="font-semibold">69</span>
         </div>
         <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-purple-600 h-2 rounded-full" style={{width: '95%'}} />
         </div>
        </div>
       </CardContent>
      </Card>

      <Card>
       <CardHeader>
        <CardTitle className="flex items-center gap-2">
         <PieChart className="w-5 h-5" />
         חלוקת בקשות לפי בתי חולים
        </CardTitle>
       </CardHeader>
       <CardContent className="space-y-4">
        <div className="space-y-3">
         <div className="flex justify-between items-center">
          <span>איכילוב</span>
          <span className="font-semibold">40%</span>
         </div>
         <div className="space-y-3">
          <div className="flex justify-between items-center">
           <span>הדסה</span>
           <span className="font-semibold">30%</span>
          </div>
          <div className="space-y-3">
           <div className="flex justify-between items-center">
            <span>שיבא</span>
            <span className="font-semibold">20%</span>
           </div>
           <div className="space-y-3">
            <div className="flex justify-between items-center">
             <span>אחרים</span>
             <span className="font-semibold">10%</span>
            </div>
           </div>
          </div>
         </div>
        </div>
       </CardContent>
      </Card>
     </div>

     <Card>
      <CardHeader>
       <CardTitle>סיכום כספי</CardTitle>
      </CardHeader>
      <CardContent>
       <div className="grid grid-cols-4 gap-6">
        <div className="text-center">
         <p className="text-2xl font-bold text-green-600">₪45,000</p>
         <p className="text-sm text-gray-600">הכנסות החודש</p>
        </div>
        <div className="text-center">
         <p className="text-2xl font-bold text-blue-600">₪38,000</p>
         <p className="text-sm text-gray-600">תשלום לצוות</p>
        </div>
        <div className="text-center">
         <p className="text-2xl font-bold text-purple-600">₪7,000</p>
         <p className="text-sm text-gray-600">רווח נקי</p>
        </div>
        <div className="text-center">
         <p className="text-2xl font-bold text-orange-600">15.6%</p>
         <p className="text-sm text-gray-600">מרווח רווח</p>
        </div>
       </div>
      </CardContent>
     </Card>
    </TabsContent>
   </Tabs>
  </div>
 )
}