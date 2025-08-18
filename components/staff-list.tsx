import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Star, Briefcase, Calendar, Phone, Mail} from 'lucide-react'
import {useAtom} from 'jotai'
import {staffAtom} from '@/atoms/data'

export function StaffList() {
  const [staff] = useAtom(staffAtom)

  if (staff.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <Briefcase className="w-16 h-16 mx-auto" />
        </div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">אין צוות רשום עדיין</h3>
        <p className="text-gray-500">כשחברי צוות יצטרפו, הם יופיעו כאן</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800">צוות שמירת הלילה הזמין</h3>
        <p className="text-gray-600">סך הכל {staff.length} חברי צוות רשומים</p>
      </div>

      <div className="grid gap-4">
        {staff.map((member) => (
          <Card key={member.id} className="border-blue-100 hover:border-blue-300 transition-colors">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.fullName}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xl font-bold text-blue-600">
                        {member.fullName.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div>
                    <CardTitle className="text-xl text-blue-800">{member.fullName}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      {member.isCertified ? (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                          אחות מוסמכת
                        </span>
                      ) : (
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                          צוות שמירה
                        </span>
                      )}
                      {member.age && (
                        <span className="text-gray-500 text-sm">גיל {member.age}</span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="text-left">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-bold">{member.rating.toFixed(1)}</span>
                  </div>
                  <div className="text-sm text-gray-500">{member.reviewsCount} ביקורות</div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              {member.isCertified && member.specialization && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">התמחות:</h4>
                  <p className="text-gray-600">{member.specialization}</p>
                  {member.experienceYears && (
                    <p className="text-sm text-gray-500">ניסיון: {member.experienceYears} שנים</p>
                  )}
                </div>
              )}

              {member.description && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">אודות:</h4>
                  <p className="text-gray-600">{member.description}</p>
                </div>
              )}

              {member.availability.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">זמינות:</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.availability.map((time, index) => (
                      <span
                        key={index}
                        className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm"
                      >
                        <Calendar className="w-3 h-3 inline ml-1" />
                        {time}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gray-200">
                <div className="text-center">
                  <div className="font-bold text-lg text-blue-600">{member.totalHours}</div>
                  <div className="text-sm text-gray-500">שעות שמירה</div>
                </div>
                <div className="text-center">
                  <div className="font-bold text-lg text-green-600">
                    {new Date(member.createdAt).toLocaleDateString('he-IL')}
                  </div>
                  <div className="text-sm text-gray-500">תאריך הצטרפות</div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="w-4 h-4 ml-2" />
                  צור קשר
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Mail className="w-4 h-4 ml-2" />
                  פרופיל מלא
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}