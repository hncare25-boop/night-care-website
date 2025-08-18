import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Star, Briefcase, Award, Clock, Heart} from 'lucide-react'

export function ExampleNurse() {
 return (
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
       {/* תיאור */}
       <div className="text-center">
        <p className="text-lg text-gray-700 leading-relaxed">
         אחות כירורגית מוסמכת, פנסיונרית בת 66 בעלת ניסיון רב שנים במחלקה כירורגית. 
         מוכנה לשהות עם יקירכם למשמרות לילה ולדאוג שהוא מקבל את הטיפול הטוב ביותר עם ידע רפואי עשיר.
        </p>
       </div>

       {/* פרטים מקצועיים */}
       <div className="grid md:grid-cols-3 gap-6">
        <Card className="border-blue-100 bg-blue-50">
         <CardContent className="p-4 text-center">
          <Briefcase className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <h4 className="font-semibold text-blue-800">ניסיון מקצועי</h4>
          <p className="text-blue-600 font-bold text-lg">40 שנים</p>
          <p className="text-sm text-blue-500">במחלקה כירורגית</p>
         </CardContent>
        </Card>

        <Card className="border-purple-100 bg-purple-50">
         <CardContent className="p-4 text-center">
          <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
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

       {/* סטטיסטיקות */}
       <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
        <h4 className="text-xl font-bold text-center text-gray-800 mb-4">הישגים עד כה</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <div className="text-center">
          <div className="font-bold text-2xl text-blue-600">184</div>
          <div className="text-sm text-gray-600">שעות שמירה</div>
         </div>
         <div className="text-center">
          <div className="font-bold text-2xl text-green-600">23</div>
          <div className="text-sm text-gray-600">משפחות מרוצות</div>
         </div>
         <div className="text-center">
          <div className="font-bold text-2xl text-purple-600">100%</div>
          <div className="text-sm text-gray-600">שביעות רצון</div>
         </div>
         <div className="text-center">
          <div className="font-bold text-2xl text-orange-600">5★</div>
          <div className="text-sm text-gray-600">דירוג ממוצע</div>
         </div>
        </div>
       </div>

       {/* ביקורות */}
       <div className="space-y-4">
        <h4 className="text-xl font-bold text-center text-gray-800">מה אומרות המשפחות</h4>
        <div className="grid md:grid-cols-2 gap-4">
         <Card className="border-green-100 bg-green-50">
          <CardContent className="p-4">
           <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map(star => (
             <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
            ))}
           </div>
           <p className="text-sm text-gray-700 mb-2">
            "אהובה הייתה מלאך שמור עבורנו. הניסיון שלה וההתמחות בכירורגיה עזרו מאוד למאמא שלי אחרי הניתוח."
           </p>
           <p className="text-xs text-gray-500">- רחל כ., בת משפחה</p>
          </CardContent>
         </Card>

         <Card className="border-blue-100 bg-blue-50">
          <CardContent className="p-4">
           <div className="flex items-center gap-1 mb-2">
            {[1, 2, 3, 4, 5].map(star => (
             <Star key={star} className="w-4 h-4 text-yellow-500 fill-current" />
            ))}
           </div>
           <p className="text-sm text-gray-700 mb-2">
            "מקצועית ברמה הגבוהה ביותר! ידעה בדיוק מתי לקרוא לאחות הצוות ומתי לטפל בעצמה. מומלצת בחום!"
           </p>
           <p className="text-xs text-gray-500">- דוד מ., בן משפחה</p>
          </CardContent>
         </Card>
        </div>
       </div>

       {/* קריאה לפעולה */}
       <div className="text-center pt-6 border-t border-gray-200">
        <div className="flex items-center justify-center gap-2 mb-4">
         <Heart className="w-5 h-5 text-red-500" />
         <span className="text-gray-700">רוצים שמירה מקצועית כמו של אהובה?</span>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
         <Button className="bg-purple-600 hover:bg-purple-700">
          בקש שמירת לילה עכשיו
         </Button>
         <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
          הצטרף לצוות השמירה
         </Button>
        </div>
       </div>
      </CardContent>
     </Card>
    </div>
   </div>
  </section>
 )
}