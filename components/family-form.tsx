import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Textarea} from '@/components/ui/textarea'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {useToast} from '@/hooks/use-toast'
import {Calendar, Heart} from 'lucide-react'

interface FamilyFormProps {
 onClose: () => void
}

export function FamilyForm({onClose}: FamilyFormProps) {
 const {toast} = useToast()
 const [isSubmitting, setIsSubmitting] = useState(false)
 const [formData, setFormData] = useState({
  contactName: '',
  phone: '',
  email: '',
  hospital: '',
  department: '',
  patientCondition: '',
  staffPreference: 'any' as 'certified' | 'uncertified' | 'any',
  requestedDates: [] as Date[],
  additionalInfo: ''
 })

 const staffPreferenceOptions = [
  {value: 'certified', label: 'אחות מוסמכת'},
  {value: 'uncertified', label: 'ללא הסמכה'},
  {value: 'any', label: 'כל סוג צוות'}
 ]

 const handleInputChange = (field: string, value: string) => {
  setFormData(prev => ({...prev, [field]: value}))
 }

 const handleDateChange = (dateStr: string) => {
  if (!dateStr) return

  const selectedDate = new Date(dateStr)
  setFormData(prev => ({
   ...prev,
   requestedDates: prev.requestedDates.some(d => d.toDateString() === selectedDate.toDateString())
    ? prev.requestedDates.filter(d => d.toDateString() !== selectedDate.toDateString())
    : [...prev.requestedDates, selectedDate]
  }))
 }

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  if (!formData.contactName || !formData.phone || !formData.email || !formData.hospital || !formData.department || !formData.patientCondition) {
   toast({
    title: 'שדות חובה חסרים',
    description: 'אנא מלא את כל השדות המסומנים בכוכבית',
    variant: 'destructive'
   })
   return
  }

  if (formData.requestedDates.length === 0) {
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

   onClose()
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
  <Card>
   <CardHeader>
    <CardTitle className="flex items-center gap-2">
     <Heart className="w-5 h-5" />
     בקשת שמירת לילה
    </CardTitle>
   </CardHeader>
   <CardContent>
    <form onSubmit={handleSubmit} className="space-y-4">
     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
       <Label htmlFor="contactName">שם איש קשר *</Label>
       <Input 
        id="contactName" 
        value={formData.contactName} 
        onChange={e => handleInputChange('contactName', e.target.value)} 
        placeholder="שם מלא" 
        required 
       />
      </div>

      <div>
       <Label htmlFor="phone">טלפון *</Label>
       <Input 
        id="phone" 
        value={formData.phone} 
        onChange={e => handleInputChange('phone', e.target.value)} 
        placeholder="050-1234567" 
        required 
       />
      </div>

      <div>
       <Label htmlFor="email">אימייל *</Label>
       <Input 
        id="email" 
        type="email" 
        value={formData.email} 
        onChange={e => handleInputChange('email', e.target.value)} 
        placeholder="example@gmail.com" 
        required 
       />
      </div>

      <div>
       <Label htmlFor="hospital">בית החולים *</Label>
       <Input 
        id="hospital" 
        value={formData.hospital} 
        onChange={e => handleInputChange('hospital', e.target.value)} 
        placeholder="איכילוב, הדסה, שיבא..." 
        required 
       />
      </div>

      <div>
       <Label htmlFor="department">מחלקה *</Label>
       <Input 
        id="department" 
        value={formData.department} 
        onChange={e => handleInputChange('department', e.target.value)} 
        placeholder="כירורגיה, פנימית, לב..." 
        required 
       />
      </div>

      <div>
       <Label htmlFor="staffPreference">העדפה לסוג צוות *</Label>
       <select 
        id="staffPreference" 
        value={formData.staffPreference} 
        onChange={e => handleInputChange('staffPreference', e.target.value)} 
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
       value={formData.patientCondition} 
       onChange={e => handleInputChange('patientCondition', e.target.value)} 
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
       {formData.requestedDates.length > 0 && (
        <div className="flex flex-wrap gap-2">
         {formData.requestedDates.map((date, index) => (
          <span 
           key={index} 
           className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm flex items-center gap-1"
          >
           <Calendar className="w-3 h-3" />
           {date.toLocaleDateString('he-IL')}
           <button
            type="button"
            onClick={() => setFormData(prev => ({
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
       value={formData.additionalInfo} 
       onChange={e => handleInputChange('additionalInfo', e.target.value)} 
       placeholder="פרטים נוספים, דרישות מיוחדות..." 
       className="min-h-[100px]" 
      />
     </div>

     <div className="flex gap-2 pt-4">
      <Button type="submit" disabled={isSubmitting} className="flex-1">
       {isSubmitting ? 'שולח בקשה...' : 'שלח בקשה'}
      </Button>
      <Button type="button" variant="outline" onClick={onClose}>
       ביטול
      </Button>
     </div>

     <div className="text-sm text-gray-500 bg-green-50 p-3 rounded-lg">
      <p>🎉 השירות חינמי בשלב הראשוני - ללא עלות!</p>
      <p>📞 ניצור איתכם קשר תוך 24 שעות</p>
      <p>🔒 כל הפרטים נשמרים באופן מוצפן ומאובטח</p>
     </div>
    </form>
   </CardContent>
  </Card>
 )
}