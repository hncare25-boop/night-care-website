import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Textarea} from '@/components/ui/textarea'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {useToast} from '@/hooks/use-toast'
import {Upload, Star, User} from 'lucide-react'

interface StaffFormProps {
 onClose: () => void
}

export function StaffForm({onClose}: StaffFormProps) {
 const {toast} = useToast()
 const [isSubmitting, setIsSubmitting] = useState(false)
 const [formData, setFormData] = useState({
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

 const availabilityOptions = ['לילות חול', 'לילות סופ"ש', 'גמיש']

 const handleInputChange = (field: string, value: string | boolean) => {
  setFormData(prev => ({...prev, [field]: value}))
 }

 const handleAvailabilityChange = (option: string) => {
  setFormData(prev => ({
   ...prev,
   availability: prev.availability.includes(option) 
    ? prev.availability.filter(item => item !== option) 
    : [...prev.availability, option]
  }))
 }

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  if (!formData.fullName || !formData.phone || !formData.email) {
   toast({
    title: 'שדות חובה חסרים',
    description: 'אנא מלא את כל השדות המסומנים בכוכבית',
    variant: 'destructive'
   })
   return
  }

  if (formData.isCertified && (!formData.experienceYears || !formData.specialization)) {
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

   onClose()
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

 return (
  <Card>
   <CardHeader>
    <CardTitle className="flex items-center gap-2">
     <User className="w-5 h-5" />
     הצטרפות לצוות שמירת הלילה
    </CardTitle>
   </CardHeader>
   <CardContent>
    <form onSubmit={handleSubmit} className="space-y-4">
     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
       <Label htmlFor="fullName">שם מלא *</Label>
       <Input 
        id="fullName" 
        value={formData.fullName} 
        onChange={e => handleInputChange('fullName', e.target.value)} 
        placeholder="הכנס שם מלא" 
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
       <Label htmlFor="age">גיל (אופציונלי)</Label>
       <Input 
        id="age" 
        type="number" 
        value={formData.age} 
        onChange={e => handleInputChange('age', e.target.value)} 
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
        checked={formData.isCertified} 
        onChange={e => handleInputChange('isCertified', e.target.checked)} 
        className="rounded border-gray-300" 
       />
       <Label htmlFor="isCertified" className="flex items-center gap-2">
        <Star className="w-4 h-4" />
        האם אחות מוסמכת? *
       </Label>
      </div>

      {formData.isCertified && (
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-6 border-r-2 border-blue-200">
        <div>
         <Label htmlFor="experienceYears">ניסיון מקצועי בשנים *</Label>
         <Input 
          id="experienceYears" 
          type="number" 
          value={formData.experienceYears} 
          onChange={e => handleInputChange('experienceYears', e.target.value)} 
          placeholder="5" 
          min="0" 
          max="50" 
          required={formData.isCertified} 
         />
        </div>

        <div>
         <Label htmlFor="specialization">התמחות/רקע רפואי *</Label>
         <Input 
          id="specialization" 
          value={formData.specialization} 
          onChange={e => handleInputChange('specialization', e.target.value)} 
          placeholder="כירורגיה, פנימית, וכו'" 
          required={formData.isCertified} 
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
         variant={formData.availability.includes(option) ? 'default' : 'outline'} 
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
       value={formData.description} 
       onChange={e => handleInputChange('description', e.target.value)} 
       placeholder="רקע מקצועי, ניסיון, מה מניע אותך..." 
       className="min-h-[100px]" 
      />
     </div>

     <div>
      <Label htmlFor="imageUrl">תמונה (אופציונלי)</Label>
      <div className="flex items-center gap-2">
       <Input 
        id="imageUrl" 
        value={formData.imageUrl} 
        onChange={e => handleInputChange('imageUrl', e.target.value)} 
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
      <Button type="button" variant="outline" onClick={onClose}>
       ביטול
      </Button>
     </div>

     <div className="text-sm text-gray-500 bg-blue-50 p-3 rounded-lg">
      <p>* השירות חינמי בשלב הראשוני</p>
      <p>* כל הפרטים נשמרים באופן מוצפן ומאובטח</p>
      <p>* הטלפון והמייל לא יוצגו למשפחות</p>
     </div>
    </form>
   </CardContent>
  </Card>
 )
}