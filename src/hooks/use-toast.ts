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
    alert(`${title ? title + ': ' : ''}${description || ''}`)
    return { id }
  }

  return {
    toast,
    dismiss: () => null,
  }
}

export { useToast, type ToasterToast as Toast }
