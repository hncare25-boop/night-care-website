import {useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Dialog, DialogContent, DialogHeader, DialogTitle} from '@/components/ui/dialog'
import {useToast} from '@/hooks/use-toast'
import {Heart, Users, Shield, Calendar, Mail, Clock, Star, CheckCircle, Building, Menu, X, Plus, MessageCircle, Settings, Database, Lock} from 'lucide-react'
import {StaffForm} from '@/components/staff-form'
import {FamilyForm} from '@/components/family-form'
import {PricingSection} from '@/components/pricing-section'
import {ExampleNurse} from '@/components/example-nurse'
import {AdminDashboard} from '@/components/admin-dashboard'
import {EnhancedUserManagement} from '@/components/admin/enhanced-user-management'
import {EnhancedLoginForm} from '@/components/auth/enhanced-login-form'
import {EnhancedProtectedRoute} from '@/components/auth/enhanced-protected-route'
import {useEnhancedAuth} from '@/contexts/enhanced-auth-context'

export function MainApp() {
 const [showStaffForm, setShowStaffForm] = useState(false)
 const [showFamilyForm, setShowFamilyForm] = useState(false)
 const [showAdminLogin, setShowAdminLogin] = useState(false)
 const [showAdminDashboard, setShowAdminDashboard] = useState(false)
 const [showUserManagement, setShowUserManagement] = useState(false)
 const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
 const {toast} = useToast()
 const {user, logout} = useEnhancedAuth()

 const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
   element.scrollIntoView({behavior: 'smooth'})
  }
  setMobileMenuOpen(false)
 }

 const handleAdminLoginSuccess = (userData: any) => {
  setShowAdminLogin(false)
  setShowAdminDashboard(true)
 }

 const getRoleDisplay = (role: string) => {
  switch (role) {
   case 'super_admin':
    return '👑 מנהל ראשי'
   case 'admin':
    return '👨‍💼 מנהל'
   case 'manager':
    return '👥 מנהל משמרות'
   default:
    return role
  }
 }

 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50" dir="rtl">
   {/* Header */}
   <header className="bg-white/90 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50">
    <div className="container mx-auto px-4 py-4">
     <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
       <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
        <Heart className="w-6 h-6 text-white" />
       </div>
       <div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">נייט-קר</h1>
        <p className="text-sm text-gray-600">שמירת לילה מקצועית</p>
       </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-4">
       <Button variant="ghost" onClick={() => scrollToSection('about')}>
        אודות השירות
       </Button>
       <Button variant="ghost" onClick={() => scrollToSection('pricing')}>
        מחירון
       </Button>
       <Button onClick={() => setShowStaffForm(true)} className="bg-blue-600 hover:bg-blue-700">
        <Plus className="w-4 h-4 ml-2" />
        הצטרפות לצוות
       </Button>
       <Button variant="outline" onClick={() => setShowFamilyForm(true)}>
        בקשת שמירה
       </Button>

       <div className="border-r border-gray-300 h-6 mx-2" />

       {user ? (
        <>
         <Button variant="outline" onClick={() => setShowAdminDashboard(true)} className="border-purple-600 text-purple-600 hover:bg-purple-50">
          <Settings className="w-4 h-4 ml-2" />
          דשבורד מנהלים
         </Button>

         {(user?.can_manage_users || user?.role === 'super_admin') && (
          <Button variant="outline" onClick={() => setShowUserManagement(true)} className="border-green-600 text-green-600 hover:bg-green-50">
           <Database className="w-4 h-4 ml-2" />
           ניהול משתמשים
          </Button>
         )}

         <div className="flex items-center gap-3 px-3 py-2 bg-blue-50 rounded-lg">
          <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
           {user.avatar_url ? <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" /> : <span className="text-white text-sm font-bold">{user.name.charAt(0)}</span>}
          </div>
          <div className="text-sm">
           <div className="font-medium text-blue-800">{user.name}</div>
           <div className="text-blue-600">{getRoleDisplay(user.role)}</div>
          </div>
          <Button size="sm" variant="ghost" onClick={logout} className="text-red-600 hover:text-red-700">
           יציאה
          </Button>
         </div>
        </>
       ) : (
        <Button onClick={() => setShowAdminLogin(true)} variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
         <Lock className="w-4 h-4 ml-2" />
         כניסת מנהלים
        </Button>
       )}
      </nav>

      {/* Mobile Menu Toggle */}
      <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
       {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </Button>
     </div>

     {/* Mobile Navigation */}
     {mobileMenuOpen && (
      <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
       <div className="flex flex-col gap-2">
        <Button variant="ghost" onClick={() => scrollToSection('about')} className="justify-start">
         אודות השירות
        </Button>
        <Button variant="ghost" onClick={() => scrollToSection('pricing')} className="justify-start">
         מחירון
        </Button>
        <Button onClick={() => setShowStaffForm(true)} className="justify-start bg-blue-600 hover:bg-blue-700">
         <Plus className="w-4 h-4 ml-2" />
         הצטרפות לצוות
        </Button>
        <Button variant="outline" onClick={() => setShowFamilyForm(true)} className="justify-start">
         בקשת שמירה
        </Button>

        <div className="border-t border-gray-300 my-2" />

        {user ? (
         <>
          <Button variant="outline" onClick={() => setShowAdminDashboard(true)} className="justify-start border-purple-600 text-purple-600 hover:bg-purple-50">
           <Settings className="w-4 h-4 ml-2" />
           דשבורד מנהלים
          </Button>

          {(user?.can_manage_users || user?.role === 'super_admin') && (
           <Button variant="outline" onClick={() => setShowUserManagement(true)} className="justify-start border-green-600 text-green-600 hover:bg-green-50">
            <Database className="w-4 h-4 ml-2" />
            ניהול משתמשים
           </Button>
          )}

          <div className="pt-2 border-t mt-2">
           <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg mb-2">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
             {user.avatar_url ? <img src={user.avatar_url} alt={user.name} className="w-full h-full object-cover" /> : <span className="text-white text-sm font-bold">{user.name.charAt(0)}</span>}
            </div>
            <div className="text-sm">
             <div className="font-medium text-blue-800">{user.name}</div>
             <div className="text-blue-600">{getRoleDisplay(user.role)}</div>
            </div>
           </div>
           <Button variant="ghost" onClick={logout} className="w-full justify-start text-red-600 hover:text-red-700">
            יציאה
           </Button>
          </div>
         </>
        ) : (
         <Button onClick={() => setShowAdminLogin(true)} variant="outline" className="justify-start border-purple-600 text-purple-600 hover:bg-purple-50">
          <Lock className="w-4 h-4 ml-2" />
          כניסת מנהלים
         </Button>
        )}
       </div>
      </nav>
     )}
    </div>
   </header>

   {/* Admin Notice */}
   {user && (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-b border-purple-200 py-3">
     <div className="container mx-auto px-4 text-center">
      <p className="text-purple-700 text-sm">
       🔐 מחובר בהצלחה עם 2FA! <strong>{user?.name}</strong> - <strong>({getRoleDisplay(user?.role || '')})</strong>
       {user?.two_fa_enabled && <span className="mr-2 text-green-600">✅ 2FA פעיל</span>}
      </p>
     </div>
    </div>
   )}

   {/* Hero Section */}
   <section className="py-20 px-4">
    <div className="container mx-auto text-center">
     <div className="max-w-4xl mx-auto">
      <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
       שמירת לילה מקצועית
       <span className="block text-blue-600">בבתי חולים</span>
      </h2>
      <p className="text-xl text-gray-600 mb-8 leading-relaxed">
       פלטפורמה מקצועית לחיבור בין משפחות חולים מאושפזים לצוות מנוסה ומסור
       <br />
       שמוכן לשמור על יקיריכם בלילות הקשים
      </p>

      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 inline-block">
       <div className="flex items-center justify-center gap-2 text-green-700 font-semibold text-lg">
        <CheckCircle className="w-6 h-6" />
        שירות חינמי בשלב הראשוני - ללא עלות לצוות או למשפחות!
       </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
       <Button size="lg" onClick={() => setShowFamilyForm(true)} className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6">
        <Calendar className="w-5 h-5 ml-2" />
        בקש שמירת לילה עכשיו
       </Button>
       <Button size="lg" variant="outline" onClick={() => setShowStaffForm(true)} className="text-lg px-8 py-6 border-blue-600 text-blue-600 hover:bg-blue-50">
        <Users className="w-5 h-5 ml-2" />
        הצטרף לצוות השמירה
       </Button>
      </div>
     </div>
    </div>
   </section>

   {/* Features Section */}
   <section id="about" className="py-16 px-4 bg-white/50">
    <div className="container mx-auto">
     <div className="text-center mb-16">
      <h3 className="text-4xl font-bold text-gray-800 mb-4">למה לבחור בנייט-קר?</h3>
      <p className="text-xl text-gray-600">השירות המקצועי והמהימן ביותר לשמירת לילה</p>
     </div>

     <div className="grid md:grid-cols-3 gap-8">
      <Card className="border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-lg">
       <CardHeader className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
         <Shield className="w-8 h-8 text-blue-600" />
        </div>
        <CardTitle className="text-blue-800">בטחון ואמינות</CardTitle>
       </CardHeader>
       <CardContent className="text-center">
        <p className="text-gray-600">כל הנתונים מוצפנים ומאובטחים ברמה הגבוהה ביותר עם הגנת פרטיות מתקדמת</p>
       </CardContent>
      </Card>

      <Card className="border-purple-100 hover:border-purple-300 transition-all duration-300 hover:shadow-lg">
       <CardHeader className="text-center">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
         <Clock className="w-8 h-8 text-purple-600" />
        </div>
        <CardTitle className="text-purple-800">זמינות 24/7</CardTitle>
       </CardHeader>
       <CardContent className="text-center">
        <p className="text-gray-600">צוות זמין בכל שעות הלילה, ימי חול וסופי שבוע. תמיד נעשה את המירב למצוא מישהו שיוכל לעזור</p>
       </CardContent>
      </Card>

      <Card className="border-green-100 hover:border-green-300 transition-all duration-300 hover:shadow-lg">
       <CardHeader className="text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
         <Star className="w-8 h-8 text-green-600" />
        </div>
        <CardTitle className="text-green-800">ניסיון וידע</CardTitle>
       </CardHeader>
       <CardContent className="text-center">
        <p className="text-gray-600">אחיות מוסמכות ובעלות ניסיון רב שנים במחלקות שונות בבתי חולים</p>
       </CardContent>
      </Card>
     </div>
    </div>
   </section>

   {/* Example Nurse */}
   <ExampleNurse />

   {/* Pricing Section */}
   <PricingSection />

   {/* Support Section */}
   <section className="py-16 px-4 bg-blue-50">
    <div className="container mx-auto text-center">
     <div className="max-w-3xl mx-auto">
      <h3 className="text-4xl font-bold text-gray-800 mb-6">זקוקים לתמיכה?</h3>
      <p className="text-xl text-gray-600 mb-8">הצוות שלנו כאן כדי לעזור לכם בכל שאלה או בקשה</p>

      <div className="grid md:grid-cols-2 gap-6">
       <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
         <MessageCircle className="w-8 h-8 text-green-600" />
         <div>
          <h4 className="text-xl font-semibold">תמיכה בווטסאפ</h4>
          <p className="text-gray-600">זמינים 24/7 לכל שאלה</p>
         </div>
        </div>
        <Button className="w-full bg-green-600 hover:bg-green-700">
         <MessageCircle className="w-4 h-4 ml-2" />
         שלח הודעה בווטסאפ
        </Button>
       </Card>

       <Card className="p-6">
        <div className="flex items-center gap-4 mb-4">
         <Mail className="w-8 h-8 text-blue-600" />
         <div>
          <h4 className="text-xl font-semibold">תמיכה במייל</h4>
          <p className="text-gray-600">תקבלו מענה תוך 24 שעות</p>
         </div>
        </div>
        <Button variant="outline" className="w-full">
         <Mail className="w-4 h-4 ml-2" />
         שלח מייל
        </Button>
       </Card>
      </div>
     </div>
    </div>
   </section>

   {/* CTA Section */}
   <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
    <div className="container mx-auto text-center">
     <div className="max-w-3xl mx-auto text-white">
      <h3 className="text-4xl font-bold mb-6">מוכנים להתחיל?</h3>
      <p className="text-xl mb-8 opacity-90">הצטרפו לפלטפורמה שכבר עוזרת למאות משפחות וצוות רפואי מקצועי</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
       <Button size="lg" variant="secondary" onClick={() => setShowFamilyForm(true)} className="text-lg px-8 py-6">
        בקש שמירת לילה
       </Button>
       <Button size="lg" variant="outline" onClick={() => setShowStaffForm(true)} className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-blue-600">
        הצטרף לצוות
       </Button>
      </div>
     </div>
    </div>
   </section>

   {/* Footer */}
   <footer className="bg-gray-900 text-white py-12 px-4">
    <div className="container mx-auto">
     <div className="grid md:grid-cols-3 gap-8">
      <div>
       <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
         <Heart className="w-5 h-5 text-white" />
        </div>
        <h4 className="text-xl font-bold">נייט-קר</h4>
       </div>
       <p className="text-gray-400">פלטפורמה מקצועית לשמירת לילה בבתי חולים</p>
       <p className="text-gray-400 mt-2">מערכת מאובטחת ומוגנת</p>
      </div>

      <div>
       <h5 className="font-semibold mb-4">יצירת קשר</h5>
       <div className="space-y-2 text-gray-400">
        <div className="flex items-center gap-2">
         <Mail className="w-4 h-4" />
         aviv20gil@gmail.com
        </div>
        <div className="flex items-center gap-2">
         <Building className="w-4 h-4" />
         GilFix
        </div>
        <div className="flex items-center gap-2">
         <MessageCircle className="w-4 h-4" />
         תמיכה בווטסאפ 24/7
        </div>
       </div>
      </div>

      <div>
       <h5 className="font-semibold mb-4">נתונים</h5>
       <div className="space-y-2 text-gray-400">
        <div>שירות חינמי בשלב הראשוני</div>
        <div>פלטפורמה בפיתוח מתמיד</div>
        <div>מאובטח עם טכנולוגיות מתקדמות</div>
       </div>
      </div>
     </div>

     <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
      <p>&copy; 2024 נייט-קר. כל הזכויות שמורות.</p>
     </div>
    </div>
   </footer>

   {/* Staff Form Modal */}
   <Dialog open={showStaffForm} onOpenChange={setShowStaffForm}>
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
     <DialogHeader>
      <DialogTitle className="text-2xl text-blue-800">הצטרפות לצוות שמירת הלילה</DialogTitle>
     </DialogHeader>
     <StaffForm onClose={() => setShowStaffForm(false)} />
    </DialogContent>
   </Dialog>

   {/* Family Form Modal */}
   <Dialog open={showFamilyForm} onOpenChange={setShowFamilyForm}>
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
     <DialogHeader>
      <DialogTitle className="text-2xl text-blue-800">בקשת שמירת לילה</DialogTitle>
     </DialogHeader>
     <FamilyForm onClose={() => setShowFamilyForm(false)} />
    </DialogContent>
   </Dialog>

   {/* Admin Login Modal */}
   <Dialog open={showAdminLogin} onOpenChange={setShowAdminLogin}>
    <DialogContent className="max-w-md" dir="rtl">
     <DialogHeader>
      <DialogTitle className="text-2xl text-purple-800 flex items-center gap-2">
       <Lock className="w-6 h-6" />
       כניסת מנהלים
      </DialogTitle>
     </DialogHeader>
     <EnhancedLoginForm onSuccess={handleAdminLoginSuccess} />
    </DialogContent>
   </Dialog>

   {/* Admin Dashboard Modal */}
   <Dialog open={showAdminDashboard} onOpenChange={setShowAdminDashboard}>
    <DialogContent className="max-w-7xl max-h-[95vh] overflow-y-auto" dir="rtl">
     <DialogHeader>
      <DialogTitle className="text-2xl text-purple-800 flex items-center gap-2">
       <Settings className="w-6 h-6" />
       דשבורד מנהלים - נייט קר
       {user && <span className="text-sm text-gray-600">(מחובר כ: {user.name})</span>}
      </DialogTitle>
     </DialogHeader>
     <EnhancedProtectedRoute requiredRole="manager">
      <AdminDashboard />
     </EnhancedProtectedRoute>
    </DialogContent>
   </Dialog>

   {/* User Management Modal */}
   <Dialog open={showUserManagement} onOpenChange={setShowUserManagement}>
    <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto" dir="rtl">
     <DialogHeader>
      <DialogTitle className="text-2xl text-green-800 flex items-center gap-2">
       <Database className="w-6 h-6" />
       ניהול משתמשים מתקדם
      </DialogTitle>
     </DialogHeader>
     <EnhancedProtectedRoute requiredRole="admin">
      <EnhancedUserManagement />
     </EnhancedProtectedRoute>
    </DialogContent>
   </Dialog>
  </div>
 )
}