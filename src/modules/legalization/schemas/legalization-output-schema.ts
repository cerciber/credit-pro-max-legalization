import { z } from 'zod';

export const legalizationOutputResponseSchema = z.object({
  status: z.number(),
  message: z.string(),
  data: z.unknown().optional(),
});

export type LegalizationOutputResponse = z.infer<
  typeof legalizationOutputResponseSchema
>;
