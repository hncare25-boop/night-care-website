import {useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Dialog, DialogContent, DialogHeader, DialogTitle} from '@/components/ui/dialog'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Textarea} from '@/components/ui/textarea'
import {Toaster} from '@/components/ui/toaster'
import {useToast} from '@/hooks/use-toast'
import {Heart, Users, Shield, Calendar, Mail, Clock, Star, CheckCircle, Building, Menu, X, Plus, Upload, MessageCircle} from 'lucide-react'

export default function App() {
 const [showStaffForm, setShowStaffForm] = useState(false)
 const [showFamilyForm, setShowFamilyForm] = useState(false)
 const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
 const {toast} = useToast()

 // Staff form state
 const [staffFormData, setStaffFormData] = useState({
  fullName: '',
  phone: '',
  email: '',
  age: '',
  isCertified: false,
  experienceYears: '',
  specialization: '',
  availability: [] as string[],
  description: '',
  imageUrl: ''
 })

 // Family form state
 const [familyFormData, setFamilyFormData] = useState({
  contactName: '',
  phone: '',
  email: '',
  hospital: '',
  department: '',
  patientCondition: '',
  staffPreference: 'any',
  requestedDates: [] as Date[],
  additionalInfo: ''
 })

 const [isSubmitting, setIsSubmitting] = useState(false)

 const availabilityOptions = ['לילות חול', 'לילות סופ"ש', 'גמיש']
 const staffPreferenceOptions = [
  {value: 'certified', label: 'אחות מוסמכת'},
  {value: 'uncertified', label: 'ללא הסמכה'},
  {value: 'any', label: 'כל סוג צוות'}
 ]

 const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId)
  if (element) {
   element.scrollIntoView({behavior: 'smooth'})
  }
  setMobileMenuOpen(false)
 }

 const handleStaffInputChange = (field: string, value: string | boolean) => {
  setStaffFormData(prev => ({...prev, [field]: value}))
 }

 const handleAvailabilityChange = (option: string) => {
  setStaffFormData(prev => ({
   ...prev,
   availability: prev.availability.includes(option) 
    ? prev.availability.filter(item => item !== option) 
    : [...prev.availability, option]
  }))
 }

 const handleFamilyInputChange = (field: string, value: string) => {
  setFamilyFormData(prev => ({...prev, [field]: value}))
 }

 const handleDateChange = (dateStr: string) => {
  if (!dateStr) return
  const selectedDate = new Date(dateStr)
  setFamilyFormData(prev => ({
   ...prev,
   requestedDates: prev.requestedDates.some(d => d.toDateString() === selectedDate.toDateString()) 
    ? prev.requestedDates.filter(d => d.toDateString() !== selectedDate.toDateString()) 
    : [...prev.requestedDates, selectedDate]
  }))
 }

 const handleStaffSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  if (!staffFormData.fullName || !staffFormData.phone || !staffFormData.email) {
   toast({
    title: 'שדות חובה חסרים',
    description: 'אנא מלא את כל השדות המסומנים בכוכבית',
    variant: 'destructive'
   })
   return
  }

  if (staffFormData.isCertified && (!staffFormData.experienceYears || !staffFormData.specialization)) {
   toast({
    title: 'פרטים חסרים',
    description: 'עבור אחות מוסמכת נדרש לציין ניסיון והתמחות',
    variant: 'destructive'
   })
   return
  }

  setIsSubmitting(true)
  
  try {
   // Simulate API call
   await new Promise(resolve => setTimeout(resolve, 2000))
   
   toast({
    title: 'הצטרפת בהצלחה לצוות!',
    description: 'תודה על הרישום. ניצור איתך קשר בקרוב לגמר הפרטים.'
   })
   
   setShowStaffForm(false)
   setStaffFormData({
    fullName: '',
    phone: '',
    email: '',
    age: '',
    isCertified: false,
    experienceYears: '',
    specialization: '',
    availability: [],
    description: '',
    imageUrl: ''
   })
  } catch (error) {
   toast({
    title: 'שגיאה ברישום',
    description: 'אירעה שגיאה בשמירת הנתונים. אנא נסה שוב.',
    variant: 'destructive'
   })
  } finally {
   setIsSubmitting(false)
  }
 }

 const handleFamilySubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  if (!familyFormData.contactName || !familyFormData.phone || !familyFormData.email || 
      !familyFormData.hospital || !familyFormData.department || !familyFormData.patientCondition) {
   toast({
    title: 'שדות חובה חסרים',
    description: 'אנא מלא את כל השדות המסומנים בכוכבית',
    variant: 'destructive'
   })
   return
  }

  if (familyFormData.requestedDates.length === 0) {
   toast({
    title: 'חסרים תאריכים',
    description: 'אנא בחר לפחות תאריך אחד לשמירה',
    variant: 'destructive'
   })
   return
  }

  setIsSubmitting(true)
  
  try {
   // Simulate API call
   await new Promise(resolve => setTimeout(resolve, 2000))
   
   toast({
    title: 'הבקשה נשלחה בהצלחה!',
    description: 'ניצור איתכם קשר בהקדם לתיאום הפרטים.'
   })
   
   setShowFamilyForm(false)
   setFamilyFormData({
    contactName: '',
    phone: '',
    email: '',
    hospital: '',
    department: '',
    patientCondition: '',
    staffPreference: 'any',
    requestedDates: [],
    additionalInfo: ''
   })
  } catch (error) {
   toast({
    title: 'שגיאה בשליחת הבקשה',
    description: 'אירעה שגיאה בשמירת הבקשה. אנא נסה שוב.',
    variant: 'destructive'
   })
  } finally {
   setIsSubmitting(false)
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
       </div>
      </nav>
     )}
    </div>
   </header>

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
        <p className="text-gray-600">כל הנתונים מוצפנים ומאובטחים, בחירת הצוות נתונה לבחירת המשפחה</p>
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
        <p className="text-gray-600">צוות זמין בכל שעות הלילה, ימי חול וסופי שבוע</p>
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
        <p className="text-gray-600">אחיות מוסמכות ובעלות ניסיון רב שנים במחלקות שונות</p>
       </CardContent>
      </Card>
     </div>
    </div>
   </section>

   {/* Example Nurse */}
   <section className="py-16 px-4 bg-gradient-to-br from-purple-50 to-blue-50">
    <div className="container mx-auto">
     <div className="text-center mb-12">
      <h3 className="text-4xl font-bold text-gray-800 mb-4">פגישו את הצוות שלנו</h3>
      <p className="text-xl text-gray-600">דוגמה לחברת צוות מקצועית שעובדת איתנו</p>
     </div>

     <div className="max-w-4xl mx-auto">
      <Card className="border-purple-200 shadow-xl bg-white/80 backdrop-blur-sm">
       <CardHeader className="text-center pb-8">
        <div className="relative mx-auto mb-6">
         <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto">
          <span className="text-4xl font-bold text-white">א</span>
         </div>
         <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-full" />
         </div>
        </div>

        <CardTitle className="text-3xl text-purple-800 mb-2">אהובה טונג'י</CardTitle>
        <div className="flex justify-center items-center gap-2 mb-4">
         <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">אחות כירורגית מוסמכת</span>
         <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">פנסיונרית</span>
        </div>

        <div className="flex justify-center items-center gap-1 mb-2">
         {[1, 2, 3, 4, 5].map(star => (
          <Star key={star} className="w-5 h-5 text-yellow-500 fill-current" />
         ))}
         <span className="mr-2 font-bold text-lg">4.8</span>
         <span className="text-gray-500 text-sm">(23 ביקורות)</span>
        </div>
       </CardHeader>

       <CardContent className="space-y-6">
        <div className="text-center">
         <p className="text-lg text-gray-700 leading-relaxed">אחות כירורגית מוסמכת, פנסיונרית בת 66 בעלת ניסיון רב שנים במחלקה כירורגית. מוכנה לשהות עם יקירכם למשמרות לילה ולדאוג שהוא מקבל את הטיפול הטוב ביותר עם ידע רפואי עשיר.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
         <Card className="border-blue-100 bg-blue-50">
          <CardContent className="p-4 text-center">
           <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
           <h4 className="font-semibold text-blue-800">ניסיון מקצועי</h4>
           <p className="text-blue-600 font-bold text-lg">40 שנים</p>
           <p className="text-sm text-blue-500">במחלקה כירורגית</p>
          </CardContent>
         </Card>

         <Card className="border-purple-100 bg-purple-50">
          <CardContent className="p-4 text-center">
           <Star className="w-8 h-8 text-purple-600 mx-auto mb-2" />
           <h4 className="font-semibold text-purple-800">התמחות</h4>
           <p className="text-purple-600 font-bold">כירורגיה</p>
           <p className="text-sm text-purple-500">טיפול פוסט-ופרטיבי</p>
          </CardContent>
         </Card>

         <Card className="border-green-100 bg-green-50">
          <CardContent className="p-4 text-center">
           <Clock className="w-8 h-8 text-green-600 mx-auto mb-2" />
           <h4 className="font-semibold text-green-800">זמינות</h4>
           <p className="text-green-600 font-bold">לילות חול</p>
           <p className="text-sm text-green-500">וסופי שבוע</p>
          </CardContent>
         </Card>
        </div>
       </CardContent>
      </Card>
     </div>
    </div>
   </section>

   {/* Pricing Section */}
   <section id="pricing" className="py-16 px-4 bg-white">
    <div className="container mx-auto">
     <div className="text-center mb-16">
      <h3 className="text-4xl font-bold text-gray-800 mb-4">מחירון שמירת לילה</h3>
      <p className="text-xl text-gray-600">שקיפות מלאה בתמחור - 8 שעות שמירה</p>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-6 inline-block">
       <div className="flex items-center gap-2 text-green-700 font-semibold">
        <CheckCircle className="w-5 h-5" />
        שירות חינמי בשלב הראשוני - ללא עלות לצוות או למשפחות!
       </div>
      </div>
     </div>

     <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
      <Card className="border-blue-200 shadow-lg">
       <CardHeader className="bg-blue-50 text-center">
        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
         <Star className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-2xl text-blue-800">אחות מוסמכת</CardTitle>
        <p className="text-blue-600">שמירה מקצועית ברמה הגבוהה ביותר</p>
       </CardHeader>
       <CardContent className="p-6 space-y-4">
        <div className="space-y-3">
         <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
           <Clock className="w-4 h-4 text-gray-600" />
           <span>יום חול (8 שעות)</span>
          </div>
          <div className="text-left">
           <div className="font-bold text-lg">140 ש"ח/שעה</div>
           <div className="text-sm text-gray-500">סה"כ: 1,120 ש"ח</div>
          </div>
         </div>

         <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center gap-2">
           <Calendar className="w-4 h-4 text-purple-600" />
           <span>סופ"ש וחג (8 שעות)</span>
          </div>
          <div className="text-left">
           <div className="font-bold text-lg text-purple-600">180 ש"ח/שעה</div>
           <div className="text-sm text-purple-500">סה"כ: 1,440 ש"ח</div>
          </div>
         </div>
        </div>

        <div className="border-t pt-4">
         <h4 className="font-semibold text-gray-800 mb-2">כולל:</h4>
         <ul className="space-y-1 text-sm text-gray-600">
          <li className="flex items-center gap-2">
           <CheckCircle className="w-4 h-4 text-green-500" />
           ניטור רפואי מקצועי
          </li>
          <li className="flex items-center gap-2">
           <CheckCircle className="w-4 h-4 text-green-500" />
           מתן תרופות והחדרות
          </li>
          <li className="flex items-center gap-2">
           <CheckCircle className="w-4 h-4 text-green-500" />
           דיווחים למשפחה ולצוות הרפואי
          </li>
         </ul>
        </div>
       </CardContent>
      </Card>

      <Card className="border-green-200 shadow-lg">
       <CardHeader className="bg-green-50 text-center">
        <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
         <Heart className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-2xl text-green-800">צוות ללא הסמכה</CardTitle>
        <p className="text-green-600">שמירה מסורה ואנושית</p>
       </CardHeader>
       <CardContent className="p-6 space-y-4">
        <div className="space-y-3">
         <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
           <Clock className="w-4 h-4 text-gray-600" />
           <span>יום חול (8 שעות)</span>
          </div>
          <div className="text-left">
           <div className="font-bold text-lg">90 ש"ח/שעה</div>
           <div className="text-sm text-gray-500">סה"כ: 720 ש"ח</div>
          </div>
         </div>

         <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2">
           <Calendar className="w-4 h-4 text-green-600" />
           <span>סופ"ש וחג (8 שעות)</span>
          </div>
          <div className="text-left">
           <div className="font-bold text-lg text-green-600">120 ש"ח/שעה</div>
           <div className="text-sm text-green-500">סה"כ: 960 ש"ח</div>
          </div>
         </div>
        </div>

        <div className="border-t pt-4">
         <h4 className="font-semibold text-gray-800 mb-2">כולל:</h4>
         <ul className="space-y-1 text-sm text-gray-600">
          <li className="flex items-center gap-2">
           <CheckCircle className="w-4 h-4 text-green-500" />
           ליווי אנושי ומסור
          </li>
          <li className="flex items-center gap-2">
           <CheckCircle className="w-4 h-4 text-green-500" />
           עזרה בפעילויות יומיומיות
          </li>
          <li className="flex items-center gap-2">
           <CheckCircle className="w-4 h-4 text-green-500" />
           קריאה לאחות במקרה הצורך
          </li>
         </ul>
        </div>
       </CardContent>
      </Card>
     </div>
    </div>
   </section>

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
       </div>
      </div>

      <div>
       <h5 className="font-semibold mb-4">עדכונים</h5>
       <div className="space-y-2 text-gray-400">
        <div>שירות חינמי בשלב הראשוני</div>
        <div>פלטפורמה בפיתוח מתמיד</div>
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
     
     <form onSubmit={handleStaffSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
       <div>
        <Label htmlFor="fullName">שם מלא *</Label>
        <Input 
         id="fullName" 
         value={staffFormData.fullName} 
         onChange={e => handleStaffInputChange('fullName', e.target.value)} 
         placeholder="הכנס שם מלא" 
         required 
        />
       </div>

       <div>
        <Label htmlFor="phone">טלפון *</Label>
        <Input 
         id="phone" 
         value={staffFormData.phone} 
         onChange={e => handleStaffInputChange('phone', e.target.value)} 
         placeholder="050-1234567" 
         required 
        />
       </div>

       <div>
        <Label htmlFor="email">אימייל *</Label>
        <Input 
         id="email" 
         type="email" 
         value={staffFormData.email} 
         onChange={e => handleStaffInputChange('email', e.target.value)} 
         placeholder="example@gmail.com" 
         required 
        />
       </div>

       <div>
        <Label htmlFor="age">גיל (אופציונלי)</Label>
        <Input 
         id="age" 
         type="number" 
         value={staffFormData.age} 
         onChange={e => handleStaffInputChange('age', e.target.value)} 
         placeholder="25" 
         min="18" 
         max="80" 
        />
       </div>
      </div>

      <div className="space-y-4">
       <div className="flex items-center space-x-2 space-x-reverse">
        <input 
         type="checkbox" 
         id="isCertified" 
         checked={staffFormData.isCertified} 
         onChange={e => handleStaffInputChange('isCertified', e.target.checked)} 
         className="rounded border-gray-300" 
        />
        <Label htmlFor="isCertified" className="flex items-center gap-2">
         <Star className="w-4 h-4" />
         האם אחות מוסמכת? *
        </Label>
       </div>

       {staffFormData.isCertified && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-6 border-r-2 border-blue-200">
         <div>
          <Label htmlFor="experienceYears">ניסיון מקצועי בשנים *</Label>
          <Input 
           id="experienceYears" 
           type="number" 
           value={staffFormData.experienceYears} 
           onChange={e => handleStaffInputChange('experienceYears', e.target.value)} 
           placeholder="5" 
           min="0" 
           max="50" 
           required={staffFormData.isCertified} 
          />
         </div>

         <div>
          <Label htmlFor="specialization">התמחות/רקע רפואי *</Label>
          <Input 
           id="specialization" 
           value={staffFormData.specialization} 
           onChange={e => handleStaffInputChange('specialization', e.target.value)} 
           placeholder="כירורגיה, פנימית, וכו'" 
           required={staffFormData.isCertified} 
          />
         </div>
        </div>
       )}
      </div>

      <div>
       <Label>זמינות (אופציונלי)</Label>
       <div className="flex flex-wrap gap-2 mt-2">
        {availabilityOptions.map(option => (
         <Button 
          key={option} 
          type="button" 
          variant={staffFormData.availability.includes(option) ? 'default' : 'outline'} 
          size="sm" 
          onClick={() => handleAvailabilityChange(option)}
         >
          {option}
         </Button>
        ))}
       </div>
      </div>

      <div>
       <Label htmlFor="description">ספר/י על עצמך (אופציונלי)</Label>
       <Textarea 
        id="description" 
        value={staffFormData.description} 
        onChange={e => handleStaffInputChange('description', e.target.value)} 
        placeholder="רקע מקצועי, ניסיון, מה מניע אותך..." 
        className="min-h-[100px]" 
       />
      </div>

      <div>
       <Label htmlFor="imageUrl">תמונה (אופציונלי)</Label>
       <div className="flex items-center gap-2">
        <Input 
         id="imageUrl" 
         value={staffFormData.imageUrl} 
         onChange={e => handleStaffInputChange('imageUrl', e.target.value)} 
         placeholder="קישור לתמונה או העלה תמונה" 
        />
        <Button type="button" variant="outline" size="icon">
         <Upload className="w-4 h-4" />
        </Button>
       </div>
      </div>

      <div className="flex gap-2 pt-4">
       <Button type="submit" disabled={isSubmitting} className="flex-1">
        {isSubmitting ? 'שולח...' : 'הצטרף לצוות'}
       </Button>
       <Button type="button" variant="outline" onClick={() => setShowStaffForm(false)}>
        ביטול
       </Button>
      </div>

      <div className="text-sm text-gray-500 bg-blue-50 p-3 rounded-lg">
       <p>* השירות חינמי בשלב הראשוני</p>
       <p>* כל הפרטים נשמרים באופן מוצפן ומאובטח</p>
       <p>* הטלפון והמייל לא יוצגו למשפחות</p>
      </div>
     </form>
    </DialogContent>
   </Dialog>

   {/* Family Form Modal */}
   <Dialog open={showFamilyForm} onOpenChange={setShowFamilyForm}>
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" dir="rtl">
     <DialogHeader>
      <DialogTitle className="text-2xl text-blue-800">בקשת שמירת לילה</DialogTitle>
     </DialogHeader>
     
     <form onSubmit={handleFamilySubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
       <div>
        <Label htmlFor="contactName">שם איש קשר *</Label>
        <Input 
         id="contactName" 
         value={familyFormData.contactName} 
         onChange={e => handleFamilyInputChange('contactName', e.target.value)} 
         placeholder="שם מלא" 
         required 
        />
       </div>

       <div>
        <Label htmlFor="phone">טלפון *</Label>
        <Input 
         id="phone" 
         value={familyFormData.phone} 
         onChange={e => handleFamilyInputChange('phone', e.target.value)} 
         placeholder="050-1234567" 
         required 
        />
       </div>

       <div>
        <Label htmlFor="email">אימייל *</Label>
        <Input 
         id="email" 
         type="email" 
         value={familyFormData.email} 
         onChange={e => handleFamilyInputChange('email', e.target.value)} 
         placeholder="example@gmail.com" 
         required 
        />
       </div>

       <div>
        <Label htmlFor="hospital">בית החולים *</Label>
        <Input 
         id="hospital" 
         value={familyFormData.hospital} 
         onChange={e => handleFamilyInputChange('hospital', e.target.value)} 
         placeholder="איכילוב, הדסה, שיבא..." 
         required 
        />
       </div>

       <div>
        <Label htmlFor="department">מחלקה *</Label>
        <Input 
         id="department" 
         value={familyFormData.department} 
         onChange={e => handleFamilyInputChange('department', e.target.value)} 
         placeholder="כירורגיה, פנימית, לב..." 
         required 
        />
       </div>

       <div>
        <Label htmlFor="staffPreference">העדפה לסוג צוות *</Label>
        <select 
         id="staffPreference" 
         value={familyFormData.staffPreference} 
         onChange={e => handleFamilyInputChange('staffPreference', e.target.value)} 
         className="w-full h-10 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
         required
        >
         {staffPreferenceOptions.map(option => (
          <option key={option.value} value={option.value}>
           {option.label}
          </option>
         ))}
        </select>
       </div>
      </div>

      <div>
       <Label htmlFor="patientCondition">מצב המטופל (תיאור קצר) *</Label>
       <Textarea 
        id="patientCondition" 
        value={familyFormData.patientCondition} 
        onChange={e => handleFamilyInputChange('patientCondition', e.target.value)} 
        placeholder="תיאור קצר של מצב המטופל, צרכים מיוחדים..." 
        className="min-h-[80px]" 
        required 
       />
      </div>

      <div>
       <Label htmlFor="requestedDate">תאריכים מבוקשים *</Label>
       <div className="space-y-2">
        <Input 
         type="date" 
         onChange={e => handleDateChange(e.target.value)} 
         min={new Date().toISOString().split('T')[0]} 
        />
        {familyFormData.requestedDates.length > 0 && (
         <div className="flex flex-wrap gap-2">
          {familyFormData.requestedDates.map((date, index) => (
           <span 
            key={index} 
            className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm flex items-center gap-1"
           >
            <Calendar className="w-3 h-3" />
            {date.toLocaleDateString('he-IL')}
            <button
             type="button"
             onClick={() => setFamilyFormData(prev => ({
              ...prev,
              requestedDates: prev.requestedDates.filter(d => d !== date)
             }))}
             className="ml-1 text-blue-600 hover:text-blue-800"
            >
             ×
            </button>
           </span>
          ))}
         </div>
        )}
       </div>
      </div>

      <div>
       <Label htmlFor="additionalInfo">מידע נוסף/הערות (אופציונלי)</Label>
       <Textarea 
        id="additionalInfo" 
        value={familyFormData.additionalInfo} 
        onChange={e => handleFamilyInputChange('additionalInfo', e.target.value)} 
        placeholder="פרטים נוספים, דרישות מיוחדות..." 
        className="min-h-[100px]" 
       />
      </div>

      <div className="flex gap-2 pt-4">
       <Button type="submit" disabled={isSubmitting} className="flex-1">
        {isSubmitting ? 'שולח בקשה...' : 'שלח בקשה'}
       </Button>
       <Button type="button" variant="outline" onClick={() => setShowFamilyForm(false)}>
        ביטול
       </Button>
      </div>

      <div className="text-sm text-gray-500 bg-green-50 p-3 rounded-lg">
       <p>🎉 השירות חינמי בשלב הראשוני - ללא עלות!</p>
       <p>📞 ניצור איתכם קשר תוך 24 שעות</p>
       <p>🔒 כל הפרטים נשמרים באופן מוצפן ומאובטח</p>
      </div>
     </form>
    </DialogContent>
   </Dialog>

   <Toaster />
  </div>
 )
}
