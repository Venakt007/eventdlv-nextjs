'use client'

import ResetPassword from '@/components/auth/ResetPassword'
import AuthLayout from '@/components/layout/AuthLayout'
import withMainLayout from '@/components/layout/withMainLayout'

function ResetPasswordPage() {
  return (
    <div>
      <AuthLayout>
        <ResetPassword />
      </AuthLayout>
    </div>
  )
}

export default withMainLayout(ResetPasswordPage)
