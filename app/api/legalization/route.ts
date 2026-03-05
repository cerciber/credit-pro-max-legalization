import { AppHandler } from '@/src/config/app-handler/app-handler';
import { legalizationInputSchema } from '@/src/modules/legalization/schemas/legalization-input-schema';
import { legalizationOutputResponseSchema } from '@/src/modules/legalization/schemas/legalization-output-schema';
import { LegalizationService } from '@/src/modules/legalization/services/legalization-service';

export const POST = AppHandler.create(
  {
    inputSchema: legalizationInputSchema,
    outputSchema: legalizationOutputResponseSchema,
  },
  async function () {
    return new LegalizationService().submitLegalization();
  }
);
