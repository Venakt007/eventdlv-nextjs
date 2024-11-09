import VerifyOTP from '@/components/auth/VerifyOTP'
import AuthLayout from '@/components/layout/AuthLayout'
import withMainLayout from '@/components/layout/withMainLayout'

function VerifyOTPPage() {
  return (
    <div>
      <AuthLayout>
        <VerifyOTP />
      </AuthLayout>
    </div>
  )
}

export default withMainLayout(VerifyOTPPage)
