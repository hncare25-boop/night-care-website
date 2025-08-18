import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {useToast} from '@/hooks/use-toast'
import {useSupabase} from '@/hooks/use-supabase'
import {Lock, User} from 'lucide-react'
import {useAtom} from 'jotai'
import {isLoggedInAtom} from '@/atoms/data'

interface AdminLoginProps {
  onClose: () => void
}

export function AdminLogin({onClose}: AdminLoginProps) {
  const {toast} = useToast()
  const {authenticateAdmin} = useSupabase()
  const [, setIsLoggedIn] = useAtom(isLoggedInAtom)
  const [isLoading, setIsLoading] = useState(false)
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  })

  const handleInputChange = (field: string, value: string) => {
    setCredentials(prev => ({...prev, [field]: value}))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!credentials.username || !credentials.password) {
      toast({
        title: "שדות חובה חסרים",
        description: "אנא מלא שם משתמש וסיסמה",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)

    try {
      const isAuthenticated = await authenticateAdmin(credentials.username, credentials.password)
      
      if (isAuthenticated) {
        setIsLoggedIn(true)
        toast({
          title: "התחברת בהצלחה",
          description: "ברוך הבא למערכת הניהול"
        })
        onClose()
      } else {
        toast({
          title: "שגיאה בכניסה",
          description: "שם המשתמש או הסיסמה שגויים",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "שגיאה במערכת",
        description: "אירעה שגיאה בהתחברות. אנא נסה שוב.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="w-8 h-8 text-blue-600" />
        </div>
        <CardTitle className="text-2xl text-blue-800">כניסת מנהל מערכת</CardTitle>
        <p className="text-gray-600">נדרשות הרשאות מנהל למערכת זו</p>
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="username">שם משתמש</Label>
            <div className="relative">
              <User className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="username"
                value={credentials.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                placeholder="הכנס שם משתמש"
                className="pr-10"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="password">סיסמה</Label>
            <div className="relative">
              <Lock className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="password"
                type="password"
                value={credentials.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                placeholder="הכנס סיסמה"
                className="pr-10"
                required
              />
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? 'מתחבר...' : 'התחבר'}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              ביטול
            </Button>
          </div>

          <div className="text-sm text-gray-500 bg-yellow-50 p-3 rounded-lg">
            <p className="font-medium mb-1">פרטי הדמו:</p>
            <p>שם משתמש: <code className="bg-gray-200 px-1 rounded">Ahuva</code></p>
            <p>סיסמה: <code className="bg-gray-200 px-1 rounded">Aa!23456</code></p>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}