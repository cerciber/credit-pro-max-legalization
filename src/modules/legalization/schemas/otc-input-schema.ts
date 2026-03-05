import { z } from 'zod';

export const otcInputSchema = z.object({
  body: z.object({
    otpCode: z.string().min(1),
  }),
});

export type OtcInput = z.infer<typeof otcInputSchema>;
