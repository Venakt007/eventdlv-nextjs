import React from 'react'
import ChangePasswordForm from '@/components/auth/ChangePasswordForm'
import ProfileLayout from '@/layout/ProfileLayout'

const ChangePassword = () => {
  return (
    <>
      <ProfileLayout>
        <ChangePasswordForm />
      </ProfileLayout>
    </>
  )
}

export default ChangePassword
