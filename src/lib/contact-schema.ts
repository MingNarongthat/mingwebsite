import { z } from 'zod'

/**
 * Shared contact-form contract. The client validates against it for instant
 * feedback; the server re-validates the same schema as the authoritative gate
 * (never trust the client). `website` is a honeypot — real users leave it empty.
 */
export const contactSchema = z.object({
  name: z.string().min(1, 'Please enter your name').max(100),
  email: z.string().email('Enter a valid email address').max(200),
  subject: z.string().max(150).optional().or(z.literal('')),
  message: z.string().min(10, 'Message should be at least 10 characters').max(5000),
  website: z.string().max(0).optional(), // honeypot: must stay empty
})

export type ContactInput = z.infer<typeof contactSchema>
