"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { loginUser, clearAuthMessage } from "@/store/slices/authSlice"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import Link from "next/link"
import ButtonBlack from "@/components/ui/ButtonBlack"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signInSchema } from "@/utils/formSchema"
import Loader3 from "@/components/ui/Loader3"
import { FaEye, FaEyeSlash } from "react-icons/fa"

const SignInForm = () => {
  const router = useRouter()
  const dispatch = useDispatch()

  const { loading, message, statusCode } = useSelector((state) => state.auth)
  const [showPassword, setShowPassword] = useState(false)

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev)
  }
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(signInSchema),
    mode: "onChange",
  })

  useEffect(() => {
    if (message) {
      console.log(statusCode)

      if (statusCode === 400) {
        toast.error(message)
        dispatch(clearAuthMessage())
      }
      if (statusCode === 200) {
        toast.success(message)
        dispatch(clearAuthMessage())
        router.push("/")
      } else if (statusCode === 203) {
        toast.info(message)
        dispatch(clearAuthMessage())
        router.push("/auth/verify-otp")
      }
    }
  }, [message, statusCode, dispatch, router])

  const onSubmit = async (data) => {
    try {
      await dispatch(loginUser(data)).unwrap()
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
        <div>
          <input
            type="email"
            id="email"
            placeholder="Email"
            {...register("email")} // Register input for email
            className="w-full p-3 border rounded-lg focus:outline-none"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
        <div className="mb-4 relative">
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            placeholder="Password"
            {...register("password")} // Register input for password
            className="w-full p-3 border rounded-lg focus:outline-none"
          />
          <div
            className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
            onClick={togglePasswordVisibility}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>
        <div className="flex items-center justify-between mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="form-checkbox"
              disabled={loading}
            />
            <span className="ml-2 text-sm">Remember Me</span>
          </label>
          <div className="text-right mt-2 text-sm text-[#ff8682] cursor-pointer">
            <Link href="/auth/send-otp">Forgot Password?</Link>
          </div>
        </div>
        <ButtonBlack
          type="submit" // Important for form submission
          className="w-full font-bold py-2 px-4 rounded"
          disabled={loading || !isValid}
        >
          {loading ? (
            <>
              <div className="flex items-center">
                <Loader3 />
                <span className="ml-2">Signing In...</span>{" "}
              </div>
            </>
          ) : (
            "Sign In"
          )}
        </ButtonBlack>
      </form>
    </div>
  )
}

export default SignInForm
