import { LegalizationRepository } from '../repository/legalization-repository';
import { LegalizationOutputResponse } from '../schemas/legalization-output-schema';
import { OtcOutputResponse } from '../schemas/otc-output-schema';

export class LegalizationService {
  private repository: LegalizationRepository;

  constructor() {
    this.repository = new LegalizationRepository();
  }

  public async validateOtc(otpCode: string): Promise<OtcOutputResponse> {
    const data = await this.repository.validateOtc(otpCode);
    return {
      status: 200,
      message: 'OTC validado correctamente',
      data,
    };
  }

  public async submitLegalization(): Promise<LegalizationOutputResponse> {
    const data = await this.repository.submitLegalization();
    return {
      status: 200,
      message: 'Legalización enviada correctamente',
      data,
    };
  }
}
