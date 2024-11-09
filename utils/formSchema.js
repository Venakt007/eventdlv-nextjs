import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

export const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const signUpSchema = z
  .object({
    fullName: z
      .string()
      .min(2, 'Full name must be at least 2 characters')
      .max(50, 'Full name must be less than 50 characters'),
    email: z.string().email('Invalid email address'),
    phone: z
      .string()
      .regex(/^[0-9]{10}$/, 'Phone number must be 10 digits')
      .or(z.literal(''))
      .optional(),
    password: z
      .string()
      .min(6, 'Password must be at least 6 characters')
      .max(20, 'Password allow 20 characters')
      .regex(/(?=.*[0-9])/, 'Password must contain at least one number')
      .regex(
        /(?=.*[a-z])/,
        'Password must contain at least one lowercase letter'
      )
      .regex(
        /(?=.*[A-Z])/,
        'Password must contain at least one uppercase letter'
      ),
    confirmPassword: z.string(),
    gender: z
      .enum(['male', 'female', 'other'], {
        invalid_type_error: 'Please select a valid gender',
      })
      .refine((value) => value !== '', {
        message: 'Please select a gender',
        path: ['gender'],
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })
export const signInFormResolver = zodResolver(signInSchema)
export const signUpFormResolver = zodResolver(signUpSchema)
