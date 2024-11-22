'use client'
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'

const Organiser = () => {
  const router = useRouter()
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    if (user.userType !== 'organiser') {
      router.push('/organiser/apply')
    }
  }, [user, router])

  return (
    <>
      <h2>Welcome Organiser</h2>
    </>
  )
}

export default Organiser
