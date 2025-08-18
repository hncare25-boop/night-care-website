import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { useSupabase } from '@/contexts/supabase-context'
import { ArrowRight, RefreshCw, Shield, Clock } from 'lucide-react'

interface TwoFactorFormProps {
  email: string
  onSuccess: (userData: any) => void
  onBack: () => void
}

export function TwoFactorForm({ email, onSuccess, onBack }: TwoFactorFormProps) {
  const [code, setCode] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [timeLeft, setTimeLeft] = useState(600) // 10 דקות
  const [debugCode, setDebugCode] = useState('')
  const { supabase } = useSupabase()
  const { toast } = useToast()

  // טיימר לספירה לאחור
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [timeLeft])

  // שליחת קוד 2FA
  const sendCode = async () => {
    setIsResending(true)
    
    // קריאה ל-Edge Function
    const functionUrl = 'https://lutkrlewmrhjvhmkpsza.supabase.co/functions/v1/send-2fa-code'
    
    const response = await fetch(functionUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email })
    })

    const result = await response.json()
    
    if (result.success) {
      // בסביבת פיתוח - נראה את הקוד
      if (result.debugCode) {
        setDebugCode(result.debugCode)
        toast({
          title: '🔐 קוד נשלח!',
          description: `קוד לבדיקה: ${result.debugCode} (יישלח לאימייל בפרודקשן)`
        })
      } else {
        toast({
          title: '📨 קוד נשלח!',
          description: 'בדוק את התיבת דואר שלך'
        })
      }
      setTimeLeft(600) // איפוס הטיימר
    } else {
      toast({
        title: 'שגיאה בשליחת קוד',
        description: result.error || 'נסה שוב',
        variant: 'destructive'
      })
    }
    
    setIsResending(false)
  }

  // אימות קוד
  const verifyCode = async () => {
    if (!code || code.length !== 6) {
      toast({
        title: 'קוד לא תקין',
        description: 'הזן קוד בן 6 ספרות',
        variant: 'destructive'
      })
      return
    }

    setIsVerifying(true)

    if (!supabase) {
      toast({
        title: 'שגיאת חיבור',
        description: 'בעיה בחיבור למסד הנתונים',
        variant: 'destructive'
      })
      setIsVerifying(false)
      return
    }

    // בדיקת הקוד במסד הנתונים
    const { data: codeData, error } = await supabase
      .from('two_factor_codes')
      .select('*')
      .eq('user_email', email)
      .eq('code', code)
      .eq('used', false)
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (error || !codeData) {
      toast({
        title: 'קוד שגוי או פג תוקף',
        description: 'בדוק את הקוד או בקש קוד חדש',
        variant: 'destructive'
      })
      setIsVerifying(false)
      return
    }

    // סימון הקוד כמשומש
    await supabase
      .from('two_factor_codes')
      .update({ used: true })
      .eq('id', codeData.id)

    // קבלת פרטי המשתמש
    const { data: userData, error: userError } = await supabase
      .from('admin_users')
      .select('*')
      .eq('email', email)
      .single()

    if (userError || !userData) {
      toast({
        title: 'שגיאה',
        description: 'לא נמצא משתמש מתאים',
        variant: 'destructive'
      })
      setIsVerifying(false)
      return
    }

    // עדכון זמן כניסה אחרון
    await supabase
      .from('admin_users')
      .update({ last_login: new Date().toISOString() })
      .eq('id', userData.id)

    toast({
      title: '🎉 כניסה בהצלחה!',
      description: `ברוך הבא ${userData.name}`
    })

    onSuccess(userData)
    setIsVerifying(false)
  }

  // שליחת קוד אוטומטית בטעינת הקומפוננטה
  useEffect(() => {
    sendCode()
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="w-8 h-8 text-white" />
        </div>
        <CardTitle className="text-2xl text-blue-800">🔐 אימות דו-שלבי</CardTitle>
        <p className="text-gray-600">הזן את הקוד שנשלח לאימייל שלך</p>
        <p className="text-sm text-blue-600 font-medium">{email}</p>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* הצגת קוד לבדיקה */}
        {debugCode && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
            <p className="text-sm text-yellow-800 mb-2">🧪 קוד לבדיקה:</p>
            <p className="text-2xl font-bold text-yellow-900">{debugCode}</p>
            <p className="text-xs text-yellow-600 mt-1">בפרודקשן יישלח לאימייל</p>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="code">קוד אימות (6 ספרות)</Label>
          <Input
            id="code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="123456"
            className="text-center text-2xl tracking-widest"
            maxLength={6}
            disabled={isVerifying}
          />
        </div>

        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>הקוד יפוג בעוד: {formatTime(timeLeft)}</span>
        </div>

        <div className="space-y-3">
          <Button 
            onClick={verifyCode}
            disabled={isVerifying || code.length !== 6}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            {isVerifying ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                מאמת...
              </>
            ) : (
              <>
                <ArrowRight className="w-4 h-4 mr-2" />
                אמת וכנס
              </>
            )}
          </Button>

          <Button 
            variant="outline" 
            onClick={sendCode}
            disabled={isResending || timeLeft > 540} // אפשר לשלוח שוב אחרי דקה
            className="w-full"
          >
            {isResending ? (
              <>
                <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                שולח...
              </>
            ) : (
              'שלח קוד חדש'
            )}
          </Button>

          <Button variant="ghost" onClick={onBack} className="w-full">
            חזור להזנת סיסמה
          </Button>
        </div>

        <div className="text-xs text-gray-500 text-center space-y-1">
          <p>🔒 הקוד תקף ל-10 דקות בלבד</p>
          <p>📧 לא קיבלת? בדוק בתיקיית הספאם</p>
          <p>🛡️ כל הנתונים מוצפנים ומאובטחים</p>
        </div>
      </CardContent>
    </Card>
  )
}