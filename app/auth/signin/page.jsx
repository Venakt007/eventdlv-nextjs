import SignInForm from '@/components/auth/SignInForm'
import withMainLayout from '@/components/layout/withMainLayout';

function SignIn() {
  return (
    <div>
      <h1>Sign In</h1>
      <SignInForm />
    </div>
  );
}

export default withMainLayout(SignIn);
