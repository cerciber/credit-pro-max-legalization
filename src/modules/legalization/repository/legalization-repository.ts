import { z } from 'zod';
import { AppError } from '@/src/config/app-error';
import { mulesoftApi } from '@/src/lib/mulesoft-api';

const otcCoreInputSchema = z.object({
  govIssueIdent: z.object({
    identSerialNum: z.string(),
    govIssueIdentType: z.string(),
  }),
  otc: z.object({
    idOtc: z.string(),
    otcCode: z.string(),
  }),
  contactInfo: z.object({
    emailAddr: z.string(),
    phoneNum: z.object({
      phone: z.string(),
    }),
  }),
});

const legalizationCoreInputSchema = z.object({
  personName: z.object({
    firstName: z.string(),
    lastName: z.string(),
  }),
  contactInfo: z.object({
    phoneNum: z.object({
      cellPhone: z.string(),
    }),
    phoneNumAdditional: z.object({
      phone: z.string(),
    }),
    emailAddr: z.string(),
    postAddr: z.object({
      addr1: z.string(),
      neighborhood: z.string(),
      cityId: z.string(),
    }),
    phoneNumResidence: z.object({
      phone: z.string(),
    }),
  }),
  channel: z.object({
    value: z.string(),
  }),
  depAcctStmtRec: z.object({
    depAcctId: z.object({
      refNumber: z.string(),
      acctId: z.string(),
    }),
  }),
  application: z.object({
    value: z.string(),
  }),
  personInfo: z.object({
    govIssueIdent: z.object({
      govIssueIdentType: z.string(),
      identSerialNum: z.string(),
      expDt: z.string(),
      birthDt: z.string(),
      gender: z.string(),
    }),
    educationLevel: z.string(),
    typeOfHousing: z.string(),
    businessProfessionGeneral: z.object({
      businessType: z.string(),
    }),
    businessActivity: z.object({
      businessType: z.string(),
    }),
    incomeAmt: z.string(),
    otherIncome: z.object({
      amt: z.string(),
    }),
    indBiometricValidation: z.string(),
  }),
  businessInfo: z.object({
    subSegment: z.string(),
    formality: z.string(),
    segment: z.string(),
    labourContractType: z.string(),
    jobMonths: z.string(),
    jobYears: z.string(),
  }),
  relationInfo: z.object({
    viabilityDate: z.string(),
    viabilityId: z.string(),
    viabilityResult: z.string(),
  }),
  adviser: z.object({
    adviserId: z.string(),
    govIssueIdent: z.object({
      govIssueIdentType: z.string(),
      identSerialNum: z.string(),
    }),
  }),
  campaigns: z.object({
    campaignId: z.string(),
    startDt: z.string(),
    endDt: z.string(),
  }),
  beneficiary: z.array(
    z.object({
      govIssueIdent: z.object({
        govIssueIdentType: z.string(),
        identSerialNum: z.string(),
      }),
      personName: z.object({
        firstName: z.string(),
      }),
      insuranceInfo: z.object({
        relationshipType: z.string(),
        percentage: z.string(),
      }),
      personInfo: z.object({
        birthDt: z.string(),
        gender: z.string(),
      }),
    })
  ),
  product: z.object({
    productId: z.object({
      groupCode: z.string(),
      subLedgerCode: z.string(),
      ledgerCode: z.string(),
    }),
  }),
  disbursement: z.object({
    amt: z.string(),
    intRateInfo: z.object({
      rate: z.string(),
    }),
    term: z.object({
      count: z.string(),
    }),
    depAcctId: z.object({
      acctId: z.string(),
    }),
    flagAutomDebit: z.string(),
    paymentDay: z.string(),
    promissoryNoteInfo: z.object({
      openDt: z.string(),
      noteNum: z.string(),
      amt: z.string(),
    }),
    radicationId: z.string(),
    cityId: z.string(),
    methodId: z.string(),
  }),
  submitOffice: z.object({
    branchId: z.string(),
  }),
});

const buildLegalizationPayload = (): z.infer<typeof legalizationCoreInputSchema> => {
  return {
    personName: {
      firstName: 'Camilo',
      lastName: 'Cliente',
    },
    contactInfo: {
      phoneNum: {
        cellPhone: '3001234567',
      },
      phoneNumAdditional: {
        phone: '6011234567',
      },
      emailAddr: 'camilo@correo.com.co',
      postAddr: {
        addr1: 'Calle 1 # 2-3',
        neighborhood: 'Centro',
        cityId: '11001',
      },
      phoneNumResidence: {
        phone: '6017654321',
      },
    },
    channel: {
      value: 'DIGITAL',
    },
    depAcctStmtRec: {
      depAcctId: {
        refNumber: '001',
        acctId: '1234567890',
      },
    },
    application: {
      value: 'CREDIT-PRO',
    },
    personInfo: {
      govIssueIdent: {
        govIssueIdentType: 'CC',
        identSerialNum: '12345678',
        expDt: '2030-01-01',
        birthDt: '1990-01-01',
        gender: 'M',
      },
      educationLevel: 'PROF',
      typeOfHousing: 'OWN',
      businessProfessionGeneral: {
        businessType: 'EMPLOYEE',
      },
      businessActivity: {
        businessType: 'SERVICES',
      },
      incomeAmt: '5000000',
      otherIncome: {
        amt: '0',
      },
      indBiometricValidation: 'Y',
    },
    businessInfo: {
      subSegment: 'PERSONAL',
      formality: 'FORMAL',
      segment: 'MASIVO',
      labourContractType: 'INDEFINITE',
      jobMonths: '6',
      jobYears: '2',
    },
    relationInfo: {
      viabilityDate: '2026-01-01',
      viabilityId: 'VIA-001',
      viabilityResult: 'APPROVED',
    },
    adviser: {
      adviserId: 'ADV001',
      govIssueIdent: {
        govIssueIdentType: 'CC',
        identSerialNum: '90000001',
      },
    },
    campaigns: {
      campaignId: 'CMP001',
      startDt: '2026-01-01',
      endDt: '2026-12-31',
    },
    beneficiary: [
      {
        govIssueIdent: {
          govIssueIdentType: 'CC',
          identSerialNum: '10000001',
        },
        personName: {
          firstName: 'Beneficiario',
        },
        insuranceInfo: {
          relationshipType: 'PADRE',
          percentage: '100',
        },
        personInfo: {
          birthDt: '1985-01-01',
          gender: 'M',
        },
      },
    ],
    product: {
      productId: {
        groupCode: '01',
        subLedgerCode: '02',
        ledgerCode: '03',
      },
    },
    disbursement: {
      amt: '13000000',
      intRateInfo: {
        rate: '1.5',
      },
      term: {
        count: '36',
      },
      depAcctId: {
        acctId: '1234567890',
      },
      flagAutomDebit: 'N',
      paymentDay: '15',
      promissoryNoteInfo: {
        openDt: '2026-03-04',
        noteNum: 'PAGARE-001',
        amt: '13000000',
      },
      radicationId: 'RAD-001',
      cityId: '11001',
      methodId: 'CHECK',
    },
    submitOffice: {
      branchId: '0001',
    },
  };
};

export class LegalizationRepository {
  public async validateOtc(otpCode: string): Promise<unknown> {
    const result = await mulesoftApi.post<
      z.infer<typeof otcCoreInputSchema>,
      unknown
    >('/api/securityManagement/V1/validateOTC', {
      input: {
        govIssueIdent: {
          identSerialNum: '12345678',
          govIssueIdentType: 'CC',
        },
        otc: {
          idOtc: 'OTC-LEGALIZATION',
          otcCode: otpCode,
        },
        contactInfo: {
          emailAddr: 'cliente@correo.com.co',
          phoneNum: {
            phone: '3001234567',
          },
        },
      },
      inputSchema: otcCoreInputSchema,
      outputSchema: z.any(),
      expectedSuccessStatus: 200,
    });

    if (result.ok) {
      return result.data;
    }

    throw new AppError(
      'Error calling /api/securityManagement/V1/validateOTC',
      result.error,
      typeof result.status === 'number' ? result.status : 500
    );
  }

  public async submitLegalization(): Promise<unknown> {
    const result = await mulesoftApi.post<
      z.infer<typeof legalizationCoreInputSchema>,
      unknown
    >('/loans-management/v1/customer', {
      input: buildLegalizationPayload(),
      inputSchema: legalizationCoreInputSchema,
      outputSchema: z.any(),
      expectedSuccessStatus: 200,
      config: {
        headers: {
          'x-invoker-branchid': '0001',
        },
      },
    });

    if (result.ok) {
      return result.data;
    }

    throw new AppError(
      'Error calling /loans-management/v1/customer',
      result.error,
      typeof result.status === 'number' ? result.status : 500
    );
  }
}
