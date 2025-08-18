import React, { createContext, useContext, useEffect, useState } from 'react'
import { createClient, SupabaseClient } from '@supabase/supabase-js'

interface SupabaseContextType {
  supabase: SupabaseClient | null
  isLoading: boolean
}

const SupabaseContext = createContext<SupabaseContextType>({
  supabase: null,
  isLoading: true
})

// תצורת Supabase - הפרויקט שיצרנו
const SUPABASE_URL = 'https://lutkrlewmrhjvhmkpsza.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx1dGtybGV3bXJoanZobWtwc3phIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzQ0OTI2OTMsImV4cCI6MjA1MDA2ODY5M30.dummy'

export function SupabaseProvider({ children }: { children: React.ReactNode }) {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // יצירת לקוח Supabase
    const client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    setSupabase(client)
    setIsLoading(false)
  }, [])

  return (
    <SupabaseContext.Provider value={{ supabase, isLoading }}>
      {children}
    </SupabaseContext.Provider>
  )
}

export function useSupabase() {
  const context = useContext(SupabaseContext)
  if (!context) {
    throw new Error('useSupabase must be used within a SupabaseProvider')
  }
  return context
}