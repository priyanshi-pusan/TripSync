import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().min(2).max(100),

  email: z.email(),

  password: z
  .string()
  .min(8)
  .regex(/[A-Z]/, 'Must contain an uppercase letter')
  .regex(/[a-z]/, 'Must contain a lowercase letter')
  .regex(/[0-9]/, 'Must contain a number'),
});
export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(1),
  });
  

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;