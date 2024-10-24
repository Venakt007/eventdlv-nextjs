'use client'
import { useState, useCallback, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { signupUser } from '@/store/slices/authSlice'
import { signUpSchema } from '@/utils/validationSchemas'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'

const SignUpForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    gender: 'other',
  })
  const [errors, setErrors] = useState({})
  const dispatch = useDispatch()
  const [isFormValid, setIsFormValid] = useState(false)
  const router = useRouter()
  const [message, setMessage] = useState('')

  const validateForm = useCallback(() => {
    try {
      signUpSchema.parse(formData)
      setErrors({})
      setIsFormValid(true)
    } catch (error) {
      const formattedErrors = {}
      error.errors.forEach(err => {
        formattedErrors[err.path[0]] = err.message
      })
      setErrors(formattedErrors)
      setIsFormValid(false)
    }
  }, [formData])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    validateForm()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrors({})

    try {
      const validatedData = signUpSchema.parse(formData)
      const result = await dispatch(signupUser(validatedData)).unwrap()
      if (result.message && result.message.includes('verify your email')) {
        setMessage(result.message)
        toast.success(result.message)
        router.push('/auth/verify-otp')
      }
    } catch (error) {
      if (error.errors) {
        // Zod validation error
        const formattedErrors = {}
        error.errors.forEach(err => {
          formattedErrors[err.path[0]] = err.message
        })
        setErrors(formattedErrors)
      } else {
        // API error
        setErrors({ form: error.message || 'An error occurred during signup' })
        toast.error(error.message || 'An error occurred during signup')
      }
    }
  }

  useEffect(() => {
    let timeoutId;
    if (message && message.includes('verify your email')) {
      toast.success(message)
      timeoutId = setTimeout(() => router.push('/auth/verify-otp'), 0)
    }
    return () => clearTimeout(timeoutId)
  }, [message, router])

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        />
        {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        />
        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
      </div>
      <div>
        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        />
        {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
      </div>
      <div>
        <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender</label>
        <select
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && <p className="text-red-500 text-sm mt-1">{errors.gender}</p>}
      </div>
      {errors.form && <p className="text-red-500 text-sm">{errors.form}</p>}
      <button 
        type="submit" 
        className={`w-full font-bold py-2 px-4 rounded ${
          isFormValid 
            ? 'bg-blue-500 hover:bg-blue-600 text-white' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
        disabled={!isFormValid}
      >
        Sign Up
      </button>
    </form>
  )
}

export default SignUpForm
