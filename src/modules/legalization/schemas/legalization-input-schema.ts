import { z } from 'zod';

export const legalizationInputSchema = z.object({
  body: z.object({}).passthrough(),
});

export type LegalizationInput = z.infer<typeof legalizationInputSchema>;
