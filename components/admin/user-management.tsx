import {useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Badge} from '@/components/ui/badge'
import {Dialog, DialogContent, DialogHeader, DialogTitle} from '@/components/ui/dialog'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs'
import {useAuth} from '@/contexts/auth-context'
import {useToast} from '@/hooks/use-toast'
import {Users, UserPlus, Search, Edit, Trash2, Key, Shield, Crown, User, Calendar, Mail, Phone} from 'lucide-react'

export function UserManagement() {
 const {users, user, createUser, deleteUser, updateUserRole, resetPassword} = useAuth()
 const {toast} = useToast()
 
 const [showCreateDialog, setShowCreateDialog] = useState(false)
 const [showEditDialog, setShowEditDialog] = useState(false)
 const [selectedUser, setSelectedUser] = useState<any>(null)
 const [searchTerm, setSearchTerm] = useState('')
 const [isSubmitting, setIsSubmitting] = useState(false)
 
 const [newUserData, setNewUserData] = useState({
  email: '',
  name: '',
  role: 'manager' as 'super_admin' | 'admin' | 'manager',
  canManageUsers: false
 })

 const filteredUsers = users.filter(u => 
  u.name.includes(searchTerm) || 
  u.email.includes(searchTerm) ||
  u.role.includes(searchTerm)
 )

 const handleCreateUser = async () => {
  if (!newUserData.email || !newUserData.name) {
   toast({
    title: 'שדות חסרים',
    description: 'אנא מלא שם ואימייל',
    variant: 'destructive'
   })
   return
  }

  setIsSubmitting(true)
  const success = await createUser(newUserData)
  
  if (success) {
   setShowCreateDialog(false)
   setNewUserData({email: '', name: '', role: 'manager', canManageUsers: false})
  }
  
  setIsSubmitting(false)
 }

 const handleDeleteUser = async (userId: string) => {
  if (confirm('האם אתה בטוח שברצונך למחוק משתמש זה?')) {
   await deleteUser(userId)
  }
 }

 const handleResetPassword = async (userId: string) => {
  const newPassword = await resetPassword(userId)
  if (newPassword) {
   alert(`הסיסמה החדשה: ${newPassword}`)
  }
 }

 const getRoleBadge = (role: string, canManageUsers?: boolean) => {
  switch (role) {
   case 'super_admin':
    return <Badge className="bg-purple-100 text-purple-800 flex items-center gap-1"><Crown className="w-3 h-3" />מנהל ראשי</Badge>
   case 'admin':
    return (
     <div className="flex items-center gap-2">
      <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1"><Shield className="w-3 h-3" />מנהל</Badge>
      {canManageUsers && <Badge className="bg-green-100 text-green-800 text-xs">+ ניהול משתמשים</Badge>}
     </div>
    )
   case 'manager':
    return <Badge className="bg-green-100 text-green-800 flex items-center gap-1"><User className="w-3 h-3" />מנהל משמרות</Badge>
   default:
    return <Badge variant="outline">{role}</Badge>
  }
 }

 const canManageUser = (targetUser: any) => {
  // מנהל ראשי יכול לנהל את כולם
  if (user?.role === 'super_admin') return true
  
  // רק מנהלים עם הרשאה יכולים לנהל אחרים
  if (!user?.canManageUsers) return false
  
  // לא ניתן לנהל מנהל ראשי
  if (targetUser.role === 'super_admin') return false
  
  // לא ניתן לנהל את עצמך
  if (targetUser.id === user.id) return false
  
  return true
 }

 return (
  <div className="p-6 space-y-6">
   <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
     <Users className="w-8 h-8 text-blue-600" />
     <div>
      <h2 className="text-2xl font-bold">ניהול משתמשים</h2>
      <p className="text-gray-600">ניהול מנהלים והרשאות במערכת</p>
     </div>
    </div>
    
    {(user?.canManageUsers || user?.role === 'super_admin') && (
     <Button onClick={() => setShowCreateDialog(true)} className="bg-blue-600 hover:bg-blue-700">
      <UserPlus className="w-4 h-4 ml-2" />
      הוסף מנהל חדש
     </Button>
    )}
   </div>

   {/* חיפוש */}
   <div className="relative">
    <Search className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
    <Input 
     placeholder="חיפוש משתמשים..." 
     value={searchTerm}
     onChange={e => setSearchTerm(e.target.value)}
     className="pr-10"
    />
   </div>

   {/* רשימת משתמשים */}
   <div className="grid gap-4">
    {filteredUsers.map(targetUser => (
     <Card key={targetUser.id} className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
       <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
         <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
          {targetUser.avatar ? (
           <img src={targetUser.avatar} alt={targetUser.name} className="w-full h-full object-cover" />
          ) : (
           <User className="w-6 h-6 text-white" />
          )}
         </div>

         <div className="space-y-1">
          <div className="flex items-center gap-3">
           <h3 className="text-lg font-semibold">{targetUser.name}</h3>
           {getRoleBadge(targetUser.role, targetUser.canManageUsers)}
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-600">
           <div className="flex items-center gap-1">
            <Mail className="w-4 h-4" />
            {targetUser.email}
           </div>
           <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            נוצר: {new Date(targetUser.createdAt).toLocaleDateString('he-IL')}
           </div>
           {targetUser.lastLogin && (
            <div className="flex items-center gap-1">
             <User className="w-4 h-4" />
             כניסה אחרונה: {new Date(targetUser.lastLogin).toLocaleDateString('he-IL')}
            </div>
           )}
          </div>
         </div>
        </div>

        {canManageUser(targetUser) && (
         <div className="flex gap-2">
          <Button 
           size="sm" 
           variant="outline"
           onClick={() => {
            setSelectedUser(targetUser)
            setShowEditDialog(true)
           }}
          >
           <Edit className="w-4 h-4" />
          </Button>
          
          <Button 
           size="sm" 
           variant="outline"
           onClick={() => handleResetPassword(targetUser.id)}
          >
           <Key className="w-4 h-4" />
          </Button>
          
          <Button 
           size="sm" 
           variant="outline"
           className="text-red-600 hover:text-red-700"
           onClick={() => handleDeleteUser(targetUser.id)}
          >
           <Trash2 className="w-4 h-4" />
          </Button>
         </div>
        )}
       </div>
      </CardContent>
     </Card>
    ))}
   </div>

   {/* דיאלוג יצירת משתמש */}
   <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
    <DialogContent dir="rtl">
     <DialogHeader>
      <DialogTitle className="flex items-center gap-2">
       <UserPlus className="w-5 h-5" />
       הוסף מנהל חדש
      </DialogTitle>
     </DialogHeader>
     
     <div className="space-y-4">
      <div>
       <Label htmlFor="name">שם מלא *</Label>
       <Input 
        id="name"
        value={newUserData.name}
        onChange={e => setNewUserData(prev => ({...prev, name: e.target.value}))}
        placeholder="הכנס שם מלא"
       />
      </div>

      <div>
       <Label htmlFor="email">אימייל *</Label>
       <Input 
        id="email"
        type="email"
        value={newUserData.email}
        onChange={e => setNewUserData(prev => ({...prev, email: e.target.value}))}
        placeholder="example@domain.com"
       />
      </div>

      <div>
       <Label htmlFor="role">רמת הרשאה *</Label>
       <select 
        id="role"
        value={newUserData.role}
        onChange={e => setNewUserData(prev => ({...prev, role: e.target.value as any}))}
        className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md"
       >
        <option value="manager">מנהל משמרות</option>
        <option value="admin">מנהל</option>
        {user?.role === 'super_admin' && <option value="super_admin">מנהל ראשי</option>}
       </select>
      </div>

      {newUserData.role === 'admin' && (
       <div className="flex items-center gap-2">
        <input 
         type="checkbox"
         id="canManageUsers"
         checked={newUserData.canManageUsers}
         onChange={e => setNewUserData(prev => ({...prev, canManageUsers: e.target.checked}))}
        />
        <Label htmlFor="canManageUsers">הרשאה לניהול משתמשים</Label>
       </div>
      )}

      <div className="flex gap-2 pt-4">
       <Button 
        onClick={handleCreateUser}
        disabled={isSubmitting}
        className="flex-1"
       >
        {isSubmitting ? 'יוצר...' : 'צור משתמש'}
       </Button>
       <Button 
        variant="outline" 
        onClick={() => setShowCreateDialog(false)}
       >
        ביטול
       </Button>
      </div>
     </div>
    </DialogContent>
   </Dialog>

   {/* דיאלוג עריכת משתמש */}
   <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
    <DialogContent dir="rtl">
     <DialogHeader>
      <DialogTitle className="flex items-center gap-2">
       <Edit className="w-5 h-5" />
       עריכת הרשאות - {selectedUser?.name}
      </DialogTitle>
     </DialogHeader>
     
     {selectedUser && (
      <div className="space-y-4">
       <div>
        <Label htmlFor="editRole">רמת הרשאה</Label>
        <select 
         id="editRole"
         defaultValue={selectedUser.role}
         className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md"
         onChange={(e) => {
          const newRole = e.target.value as 'super_admin' | 'admin' | 'manager'
          updateUserRole(selectedUser.id, newRole, selectedUser.canManageUsers)
         }}
        >
         <option value="manager">מנהל משמרות</option>
         <option value="admin">מנהל</option>
         {user?.role === 'super_admin' && <option value="super_admin">מנהל ראשי</option>}
        </select>
       </div>

       {selectedUser.role === 'admin' && (
        <div className="flex items-center gap-2">
         <input 
          type="checkbox"
          id="editCanManageUsers"
          defaultChecked={selectedUser.canManageUsers}
          onChange={(e) => updateUserRole(selectedUser.id, selectedUser.role, e.target.checked)}
         />
         <Label htmlFor="editCanManageUsers">הרשאה לניהול משתמשים</Label>
        </div>
       )}

       <Button 
        variant="outline" 
        onClick={() => setShowEditDialog(false)}
        className="w-full"
       >
        סגור
       </Button>
      </div>
     )}
    </DialogContent>
   </Dialog>
  </div>
 )
}