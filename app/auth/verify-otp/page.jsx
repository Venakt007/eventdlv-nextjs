import VerifyOTP from '@/components/auth/VerifyOTP'
import withMainLayout from '@/components/layout/withMainLayout';

function VerifyOTPPage() {
  return (
    <div>
      <h1>Verify OTP</h1>
      <VerifyOTP />
    </div>
  );
}

export default withMainLayout(VerifyOTPPage);