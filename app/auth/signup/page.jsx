import SignUpForm from '@/components/auth/SignUpForm'
import withMainLayout from '@/components/layout/withMainLayout'

const SignUpPage = () => {
  return (
    <div className="max-w-md mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
      <SignUpForm />
    </div>
  )
}

export default withMainLayout(SignUpPage)
