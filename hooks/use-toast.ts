import * as React from "react"

type ToasterToast = {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactElement
  variant?: "default" | "destructive"
}

function useToast() {
  const toast = ({ title, description, variant = "default", ...props }: Omit<ToasterToast, "id">) => {
    const id = Math.random().toString()
    
    // Simple alert for demo - in real app this would be a proper toast
    const message = `${title ? title + ': ' : ''}${description || ''}`
    alert(message)
    
    return { id }
  }

  return {
    toast,
    dismiss: () => null,
  }
}

export { useToast, type ToasterToast as Toast }