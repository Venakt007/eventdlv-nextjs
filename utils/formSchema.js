import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { getEventFromLocalStorage } from "@/store/LocalStorage"

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

export const signUpSchema = z
  .object({
    fullName: z
      .string()
      .min(2, "Full name must be at least 2 characters")
      .max(50, "Full name must be less than 50 characters"),
    email: z.string().email("Invalid email address"),
    phone: z
      .string()
      .regex(/^[0-9]{10}$/, "Phone number must be 10 digits")
      .or(z.literal(""))
      .optional(),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .max(20, "Password allow 20 characters")
      .regex(/(?=.*[0-9])/, "Password must contain at least one number")
      .regex(
        /(?=.*[a-z])/,
        "Password must contain at least one lowercase letter"
      )
      .regex(
        /(?=.*[A-Z])/,
        "Password must contain at least one uppercase letter"
      ),
    confirmPassword: z.string(),
    gender: z
      .enum(["male", "female", "other"], {
        invalid_type_error: "Please select a valid gender",
      })
      .refine((value) => value !== "", {
        message: "Please select a gender",
        path: ["gender"],
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })
export const ACCEPTED_IMAGE_TYPES = ["jpeg", "jpg", "png", "webp"]
export const MAX_FILE_SIZE = 1024 * 1024 * 5

export const eventSchema = z
  .object({
    title: z
      .string()
      .min(5, "Title must be at least 5 characters long.")
      .max(50, "Title must be at most 50 characters long."),
    category: z.string().min(1, "Please select a category"),
    description: z
      .string()
      .min(20, "Description must be at least 20 characters long.")
      .max(1000, "Description must be at most 1000 characters long."),
    hashtags: z
      .array(z.string())
      .refine((tags) => tags && tags.length >= 1, {
        message: "Add at least 1 hashtag",
      })
      .refine((tags) => tags && tags.length <= 5, {
        message: "Maximum of 5 hashtags allowed",
      })
      .refine((tags) => tags && tags.every((tag) => tag.length <= 20), {
        message: "Each hashtag must be 20 characters or less",
      })
      .refine((tags) => tags && new Set(tags).size === tags.length, {
        message: "Duplicate hashtags are not allowed",
      }),
    bannerImage: z
      .array(
        z.object({
          url: z.string().url("Invalid image URL"),
          type: z.enum(["image", "video"]),
        })
      )
      .nonempty("Please upload a banner image"),
    eventDates: z
      .object({
        startDate: z.string().min(1, "Start date is required"),
        endDate: z.string().min(1, "End date is required"),
      })
      .superRefine((dates, ctx) => {
        const startDate = new Date(dates.startDate)
        const endDate = new Date(dates.endDate)
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        if (isNaN(startDate.getTime())) {
          ctx.addIssue({
            path: ["startDate"],
            message: "Invalid start date",
          })
        }

        if (isNaN(endDate.getTime())) {
          ctx.addIssue({
            path: ["endDate"],
            message: "Invalid end date",
          })
        }

        if (startDate < today) {
          ctx.addIssue({
            path: ["startDate"],
            message: "Start date must be today or in the future",
          })
        }

        if (endDate <= startDate) {
          ctx.addIssue({
            path: ["endDate"],
            message: "End date must be after the start date",
          })
        }
      }),
    isOffline: z.boolean(),
    isPaid: z.boolean(),
    contactPhone: z
      .string()
      .min(1, "Contact phone is required")
      .regex(/^[0-9]{10}$/, "Phone number must be 10 digits"),
    contactEmail: z
      .string()
      .email("Invalid email address")
      .max(255, "Email must be 255 characters or less"),
    totalTickets: z
      .number()
      .int("Total tickets must be a whole number")
      .min(0, "Total tickets must be 0 or more")
      .max(10000, "Total tickets cannot exceed 10,000"),
    minTicketsPerBooking: z
      .number()
      .int("Minimum tickets must be a whole number")
      .min(1, "Minimum tickets per booking must be at least 1")
      .default(1),
    maxTicketsPerBooking: z
      .number()
      .int("Maximum tickets must be a whole number")
      .min(1, "Maximum tickets per booking must be at least 1")
      .max(20, "Maximum tickets per booking cannot exceed 20")
      .refine(
        (max) => max >= 1,
        "Maximum tickets per booking must be at least 1"
      ),

    salesDatetime: z
      .object({
        saleStartDatetime: z.string().min(1, "Start date is required"),
        saleEndDatetime: z.string().min(1, "End date is required"),
      })
      .superRefine((dates, ctx) => {
        const savedEvent = getEventFromLocalStorage()
        const eventStartDate = new Date(savedEvent.eventDates.startDate)

        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const saleStartDate = new Date(dates.saleStartDatetime)
        const saleEndDate = new Date(dates.saleEndDatetime)

        // Validate sale start date
        if (isNaN(saleStartDate.getTime())) {
          ctx.addIssue({
            path: ["saleStartDatetime"],
            message: "Invalid sale start date",
          })
        }

        // Validate sale end date
        if (isNaN(saleEndDate.getTime())) {
          ctx.addIssue({
            path: ["saleEndDatetime"],
            message: "Invalid sale end date",
          })
        }

        // Sale start date must be today or in the future
        if (saleStartDate < today) {
          ctx.addIssue({
            path: ["saleStartDatetime"],
            message: "Sale start date must be today or in the future",
          })
        }

        // Sale end date must be after sale start date
        if (saleEndDate <= saleStartDate) {
          ctx.addIssue({
            path: ["saleEndDatetime"],
            message: "Sale end date must be after the sale start date",
          })
        }

        // Sale end date must be before or on the event start date
        if (saleEndDate > eventStartDate) {
          ctx.addIssue({
            path: ["saleEndDatetime"],
            message: "Sale end date must be before or on the event start date",
          })
        }

        // Sale end date must be before or on the event start date
        if (saleStartDate > eventStartDate) {
          ctx.addIssue({
            path: ["saleStartDatetime"],
            message:
              "Sale start date must be before or on the event start date",
          })
        }
      }),

    ticketInfo: z
      .array(
        z.object({
          ticketType: z.enum(["Gold", "Silver", "Platinum"]),
          totalQuantity: z.number().min(0, "Total quantity must be 0 or more"),
          price: z.number().min(0, "Price must be 0 or more"),
        })
      )
      .nonempty("At least one ticket type is required")
      .refine((tickets) => tickets.some((ticket) => ticket.totalQuantity > 0), {
        message: "At least one ticket type must have a quantity greater than 0",
      }),
    eventVenue: z.object({
      name: z
        .string()
        .min(5, "venue is required.")
        .max(255, "Venue name must be 255 characters or less"),
      streetLine1: z.string().min(5, "street Line 1 is required."),
      streetLine2: z.string().min(5, "street Line 2 is required."),
    }),
    mapLocation: z.string().refine(
      (value) => {
        const regex = /^https:\/\/www\.google\.com\/maps\/embed\?pb=.+$/
        return regex.test(value)
      },
      {
        message: "Invalid Google Maps embed URL",
      }
    ),
    city: z
      .string()
      .min(1, "City is required ")
      .max(255, "City must be 255 characters or less"),
    eventUrl: z
      .string()
      .url("Please enter a valid URL")
      .refine(
        (url) => url.startsWith("https://") || url.startsWith("http://"),
        "URL must start with http:// or https://"
      )
      .refine((url) => url.length <= 2048, "URL is too long"),
    itemsToCarry: z.array(z.string()).optional(),
    arrangementDetails: z.array(z.string()).optional(),
    utilities: z.array(z.string()).optional(),
  })
  .refine((data) => data.maxTicketsPerBooking <= data.totalTickets, {
    message: "Maximum tickets per booking cannot exceed total tickets",
    path: ["maxTicketsPerBooking"],
  })

export const organiserApplySchema = z.object({
  fullName: z
    .string()
    .min(2, "Organizer name must be at least 2 characters")
    .max(100, "Organizer name must be less than 100 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .optional(),
  address: z
    .string()
    .min(20, "Address must be at least 20 characters")
    .refine((value) => !value || value.length <= 255, {
      message: "Address must be less than 255 characters",
    }),
  bio: z
    .string()
    .min(10, "Bio must be at least 10 characters")
    .max(500, "Bio must be less than 500 characters")
    .optional(),
  organiserLogo: z.instanceof(File).optional(),
  socialLinks: z.object({
    twitter: z
      .string()
      .optional()
      .refine(
        (url) =>
          !url || (url.startsWith("http") && url.includes("twitter.com")),
        "Must be a valid Twitter URL"
      ),
    instagram: z
      .string()
      .optional()
      .refine(
        (url) =>
          !url || (url.startsWith("http") && url.includes("instagram.com")),
        "Must be a valid Instagram URL"
      ),
    facebook: z
      .string()
      .optional()
      .refine(
        (url) =>
          !url || (url.startsWith("http") && url.includes("facebook.com")),
        "Must be a valid Facebook URL"
      ),
    linkedin: z
      .string()
      .optional()
      .refine(
        (url) =>
          !url || (url.startsWith("http") && url.includes("linkedin.com")),
        "Must be a valid LinkedIn URL"
      ),
    youtube: z
      .string()
      .optional()
      .refine(
        (url) =>
          !url || (url.startsWith("http") && url.includes("youtube.com")),
        "Must be a valid YouTube URL"
      ),
    website: z
      .string()
      .optional()
      .refine(
        (url) => !url || url.startsWith("http"),
        "Must be a valid Website URL"
      ),
  }),
})

export const createEventFormResolver = zodResolver(eventSchema)
export const signInFormResolver = zodResolver(signInSchema)
export const signUpFormResolver = zodResolver(signUpSchema)
export const organiserApplyFormResolver = zodResolver(organiserApplySchema)
