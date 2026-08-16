import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const applicantSchema = z.object({
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  gender: z.enum(['male', 'female'], {
    required_error: 'Gender is required',
  }),
  phone_number: z.string().optional(),
  email: z.string().email('Invalid email address'),
  house_number: z.string().optional(),
  town: z.string().optional(),
  postcode: z.string().optional(),
  skills: z.array(z.string()).min(1, 'At least one skill is required'), // Made required
  language: z.array(z.string()).min(1, 'At least one language is required'), // Made required
  dspi_certificate: z.boolean().default(false),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ApplicantFormData = z.infer<typeof applicantSchema>;