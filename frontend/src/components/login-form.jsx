import { cn } from '@/lib/utils'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider } from '../firebase'
import { login } from '@/features/auth'
import { useDispatch } from 'react-redux'
import { setuserData } from '@/redux/userSlice'




export function LoginForm({ className, ...props }) {

  const dispatch = useDispatch()
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider)
      const token = await result.user.getIdToken()
      const data = await login(token)

      console.log('Login successful:', data)
      dispatch(setuserData(data))
    } catch (error) {
      console.error('Google login failed:', error)
    }
  }





  return (
    <section
      className={cn(
        'w-full max-w-md rounded-[28px] border border-[#dce6e2] bg-white p-7 shadow-[0_24px_70px_-38px_rgba(29,55,49,0.42)] sm:p-10',
        className,
      )}
      {...props}
    >
      <h1 className="text-3xl font-semibold tracking-[-0.04em] text-[#172a28]">
        Welcome back
      </h1>
      <p className="mt-2 text-sm leading-6 text-[#667571]">
        Sign in to continue to your account.
      </p>
      <button
      onClick={handleGoogleLogin}
        type="button"
        className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#d4ddda] bg-white px-4 text-[15px] font-medium text-[#23312e] transition-colors hover:bg-[#f7f9f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3a806c]"
      >
        <svg
          aria-hidden="true"
          className="h-[18px] w-[18px]"
          viewBox="0 0 24 24"
        >
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.75 3.28-8.09Z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.05-3.71 1.05-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23Z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.15a11 11 0 0 0 0 9.86l3.69-2.84Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.75c1.62 0 3.06.56 4.21 1.66l3.15-3.15A10.53 10.53 0 0 0 12 1a11 11 0 0 0-9.85 6.07l3.69 2.84C6.71 6.68 9.14 4.75 12 4.75Z"
          />
        </svg>
        Continue with Google
      </button>
    </section>
  )
}
