import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {CheckCircle, Clock, Star, Calendar} from 'lucide-react'

export function PricingSection() {
 return (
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
     {/* אחות מוסמכת */}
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

        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
         <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-600" />
          <span>שעה נוספת (חול)</span>
         </div>
         <div className="text-left">
          <div className="font-bold text-lg">180 ש"ח/שעה</div>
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

        <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg border border-purple-200">
         <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-purple-600" />
          <span>שעה נוספת (סופ"ש)</span>
         </div>
         <div className="text-left">
          <div className="font-bold text-lg text-purple-600">230 ש"ח/שעה</div>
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
         <li className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          טיפול בחירום
         </li>
        </ul>
       </div>
      </CardContent>
     </Card>

     {/* אחות ללא הסמכה */}
     <Card className="border-green-200 shadow-lg">
      <CardHeader className="bg-green-50 text-center">
       <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
        <Clock className="w-8 h-8 text-white" />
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

        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
         <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-600" />
          <span>שעה נוספת (חול)</span>
         </div>
         <div className="text-left">
          <div className="font-bold text-lg">120 ש"ח/שעה</div>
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

        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg border border-green-200">
         <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-green-600" />
          <span>שעה נוספת (סופ"ש)</span>
         </div>
         <div className="text-left">
          <div className="font-bold text-lg text-green-600">150 ש"ח/שעה</div>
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
         <li className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          דיווחים למשפחה
         </li>
        </ul>
       </div>
      </CardContent>
     </Card>
    </div>

    <div className="text-center mt-12">
     <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-3xl mx-auto">
      <h4 className="text-xl font-bold text-blue-800 mb-3">הערות חשובות</h4>
      <div className="text-sm text-blue-700 space-y-2">
       <p>• המחירים כוללים מע"מ</p>
       <p>• תשלום ישירות לצוות השמירה</p>
       <p>• אפשרות לביטול עד 24 שעות מראש</p>
       <p>• במקרים דחופים - זמינות מיידית בתוספת תשלום</p>
       <p className="font-semibold">🎉 בשלב הראשוני השירות חינמי לחלוטין!</p>
      </div>
     </div>
    </div>
   </div>
  </section>
 )
}