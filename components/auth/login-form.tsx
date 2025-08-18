import type React from 'react'
import {useState} from 'react'
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {useToast} from '@/hooks/use-toast'
import {useAuth} from '@/contexts/auth-context'
import {Heart, Mail, Lock, Eye, EyeOff, Shield, Crown, User} from 'lucide-react'

export function LoginForm() {
 const [email, setEmail] = useState('')
 const [password, setPassword] = useState('')
 const [showPassword, setShowPassword] = useState(false)
 const [isLoggingIn, setIsLoggingIn] = useState(false)
 const [isGoogleLogin, setIsGoogleLogin] = useState(false)

 const {login, loginWithGoogle} = useAuth()
 const {toast} = useToast()

 const handleEmailLogin = async (e: React.FormEvent) => {
  e.preventDefault()

  if (!email || !password) {
   toast({
    title: 'שדות חסרים',
    description: 'אנא מלא אימייל וסיסמה',
    variant: 'destructive'
   })
   return
  }

  setIsLoggingIn(true)

  const success = await login(email, password)

  if (!success) {
   toast({
    title: 'כניסה נכשלה',
    description: 'אימייל או סיסמה שגויים',
    variant: 'destructive'
   })
  }

  setIsLoggingIn(false)
 }

 const handleGoogleLogin = async () => {
  setIsGoogleLogin(true)

  const success = await loginWithGoogle()

  if (!success) {
   toast({
    title: 'כניסה נכשלה',
    description: 'שגיאה בכניסה עם Google',
    variant: 'destructive'
   })
  }

  setIsGoogleLogin(false)
 }

 const fillDemo = (type: 'super_admin' | 'admin' | 'manager') => {
  switch (type) {
   case 'super_admin':
    setEmail('aviv20gil@gmail.com')
    setPassword('Dp9!4302')
    break
   case 'admin':
    setEmail('manager@nightcare.co.il')
    setPassword('manager123')
    break
   case 'manager':
    setEmail('shift@nightcare.co.il')
    setPassword('shift123')
    break
  }
 }

 return (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4" dir="rtl">
   <Card className="w-full max-w-md shadow-xl border-blue-100">
    <CardHeader className="text-center space-y-4">
     <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto">
      <Heart className="w-10 h-10 text-white" />
     </div>
     <div>
      <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">נייט-קר</CardTitle>
      <p className="text-gray-600 mt-2">דשבורד מנהלים</p>
     </div>
    </CardHeader>

    <CardContent className="space-y-6">
     <form onSubmit={handleEmailLogin} className="space-y-4">
      <div className="space-y-2">
       <Label htmlFor="email">כתובת אימייל</Label>
       <div className="relative">
        <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@nightcare.co.il" className="pr-10" disabled={isLoggingIn || isGoogleLogin} />
       </div>
      </div>

      <div className="space-y-2">
       <Label htmlFor="password">סיסמה</Label>
       <div className="relative">
        <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input id="password" type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="הזן סיסמה" className="pr-10 pl-10" disabled={isLoggingIn || isGoogleLogin} />
        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600" disabled={isLoggingIn || isGoogleLogin}>
         {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
       </div>
      </div>

      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoggingIn || isGoogleLogin}>
       {isLoggingIn ? 'מתחבר...' : 'כניסה'}
      </Button>
     </form>

     <div className="relative">
      <div className="absolute inset-0 flex items-center">
       <span className="w-full border-t border-gray-300" />
      </div>
      <div className="relative flex justify-center text-sm">
       <span className="px-2 bg-white text-gray-500">או</span>
      </div>
     </div>

     <Button onClick={handleGoogleLogin} variant="outline" className="w-full" disabled={isLoggingIn || isGoogleLogin}>
      <svg className="w-4 h-4 ml-2" viewBox="0 0 24 24">
       <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
       <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
       <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
       <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
      {isGoogleLogin ? 'מתחבר...' : 'כניסה עם Google'}
     </Button>

     {/* משתמשי דמו מהירים */}
     <div className="bg-blue-50 p-4 rounded-lg space-y-3">
      <h4 className="font-semibold text-blue-800 mb-2">כניסה מהירה - משתמשי דמו:</h4>
      
      <div className="space-y-2">
       <Button 
        variant="outline" 
        onClick={() => fillDemo('super_admin')}
        className="w-full text-right justify-start border-purple-200 hover:bg-purple-50"
        disabled={isLoggingIn || isGoogleLogin}
       >
        <Crown className="w-4 h-4 ml-2" />
        <div className="text-right">
         <div className="font-semibold text-purple-700">מנהל ראשי - אביב גיל</div>
         <div className="text-xs text-purple-600">aviv20gil@gmail.com</div>
        </div>
       </Button>

       <Button 
        variant="outline" 
        onClick={() => fillDemo('admin')}
        className="w-full text-right justify-start border-blue-200 hover:bg-blue-50"
        disabled={isLoggingIn || isGoogleLogin}
       >
        <Shield className="w-4 h-4 ml-2" />
        <div className="text-right">
         <div className="font-semibold text-blue-700">מנהל - שרה כהן</div>
         <div className="text-xs text-blue-600">manager@nightcare.co.il</div>
        </div>
       </Button>

       <Button 
        variant="outline" 
        onClick={() => fillDemo('manager')}
        className="w-full text-right justify-start border-green-200 hover:bg-green-50"
        disabled={isLoggingIn || isGoogleLogin}
       >
        <User className="w-4 h-4 ml-2" />
        <div className="text-right">
         <div className="font-semibold text-green-700">מנהל משמרות - דוד לוי</div>
         <div className="text-xs text-green-600">shift@nightcare.co.il</div>
        </div>
       </Button>
      </div>
     </div>
    </CardContent>
   </Card>
  </div>
 )
}