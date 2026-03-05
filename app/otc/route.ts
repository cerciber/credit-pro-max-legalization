import { AppHandler } from '@/src/config/app-handler/app-handler';
import {
  OtcInput,
  otcInputSchema,
} from '@/src/modules/legalization/schemas/otc-input-schema';
import { otcOutputResponseSchema } from '@/src/modules/legalization/schemas/otc-output-schema';
import { LegalizationService } from '@/src/modules/legalization/services/legalization-service';

export const POST = AppHandler.create(
  {
    inputSchema: otcInputSchema,
    outputSchema: otcOutputResponseSchema,
  },
  async function (req: OtcInput) {
    return new LegalizationService().validateOtc(req.body.otpCode);
  }
);
