import {SupabaseProvider} from '@/contexts/supabase-context'
import {EnhancedAuthProvider} from '@/contexts/enhanced-auth-context'
import {MainApp} from '@/components/main-app'
import {Toaster} from '@/components/ui/toaster'

export default function App() {
 return (
  <SupabaseProvider>
   <EnhancedAuthProvider>
    <MainApp />
    <Toaster />
   </EnhancedAuthProvider>
  </SupabaseProvider>
 )
}