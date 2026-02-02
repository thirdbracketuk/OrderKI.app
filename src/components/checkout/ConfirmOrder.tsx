'use client'

import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export const ConfirmOrder: React.FC = () => {
  const router = useRouter()

  // This component is not used when cash on delivery is enabled. Redirect
  // immediately to the home page as there is no payment intent to confirm.
  useEffect(() => {
    router.push('/')
  }, [router])

  return null
}
