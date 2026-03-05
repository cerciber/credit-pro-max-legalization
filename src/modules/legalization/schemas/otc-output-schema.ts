import { z } from 'zod';

export const otcOutputResponseSchema = z.object({
  status: z.number(),
  message: z.string(),
  data: z.unknown().optional(),
});

export type OtcOutputResponse = z.infer<typeof otcOutputResponseSchema>;
