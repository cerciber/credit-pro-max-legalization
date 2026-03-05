'use client';

import { Box, Link, TextField, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import Card from '@/app/components/Card';
import Button from '@/app/components/Button';
import { API_ROUTES } from '@/app/config/routes';
import { api } from '@/app/lib/api';

const OTP_LENGTH = 4;

const otpFieldSx = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: '#FFFFFF',
    '& fieldset': {
      borderColor: '#9FB2C3',
    },
    '&:hover fieldset': {
      borderColor: '#7F97AB',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#4D70D1',
    },
  },
};

export default function LegalizationPage(): React.ReactNode {
  const router = useRouter();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [otpTouched, setOtpTouched] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(60);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    window.parent.postMessage({ type: 'CREDIT_FLOW_READY' }, '*');
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((previous) => previous - 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const isOtpComplete = useMemo(
    () => otp.every((digit) => digit.trim().length === 1),
    [otp]
  );

  const handleOtpChange = (index: number, value: string): void => {
    const digit = value.replace(/\D/g, '').slice(-1);

    setOtp((previousOtp) => {
      const next = [...previousOtp];
      next[index] = digit;
      return next;
    });

    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleContinue = async (): Promise<void> => {
    setOtpTouched(true);
    if (!isOtpComplete) {
      return;
    }

    const otpCode = otp.join('');
    setIsSubmitting(true);

    try {
      await api.post<{ otpCode: string }, { status: number; message: string }>(
        API_ROUTES.otc,
        { otpCode }
      );
      await api.post<Record<string, never>, { status: number; message: string }>(
        API_ROUTES.legalization,
        {}
      );
    } finally {
      setIsSubmitting(false);
    }

    router.push('/finalize?nav=false');
  };

  return (
    <Card data-testid="legalization-page-card">
      <Box sx={{ maxWidth: 560, mx: 'auto' }}>
        <Typography variant="h2" sx={{ textAlign: 'center', mb: 1.5 }}>
          ¡Camilo, legalicemos su crédito!
        </Typography>

        <Typography variant="body1" sx={{ textAlign: 'center', mb: 2 }}>
          A continuación encontrará el pagaré.
        </Typography>

        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Link component="button" underline="none" sx={{ fontWeight: 600 }}>
            Quiero leer el documento
          </Link>
        </Box>

        <Typography variant="body2" sx={{ textAlign: 'center', mb: 2.5 }}>
          Firme el pagaré con el código recibido.
        </Typography>

        <Typography variant="body1" sx={{ textAlign: 'center', mb: 2 }}>
          Digite el código enviado a su celular +57 31••••••54 y/o a su correo
          ••••••@correo.com.co
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: `repeat(${OTP_LENGTH}, 1fr)`,
            gap: 1,
            mb: 1.5,
          }}
        >
          {otp.map((digit, index) => (
            <TextField
              key={`otp-${index}`}
              inputRef={(element) => {
                inputRefs.current[index] = element;
              }}
              value={digit}
              onChange={(event) => handleOtpChange(index, event.target.value)}
              onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) =>
                handleOtpKeyDown(index, event)
              }
              inputProps={{
                inputMode: 'numeric',
                maxLength: 1,
                style: {
                  textAlign: 'center',
                  fontSize: '1.4rem',
                  fontWeight: 600,
                  padding: '14px 0',
                },
              }}
              error={otpTouched && !digit}
              sx={otpFieldSx}
            />
          ))}
        </Box>

        {otpTouched && !isOtpComplete ? (
          <Typography
            variant="body2"
            color="error"
            sx={{ mb: 1.5, textAlign: 'center' }}
          >
            Ingrese el código OTP completo para continuar.
          </Typography>
        ) : null}

        <Typography variant="body2" sx={{ textAlign: 'center', mb: 0.5 }}>
          Volver a enviar código
        </Typography>

        <Typography variant="h6" sx={{ textAlign: 'center', mb: 3 }}>
          {secondsLeft} segundos
        </Typography>

        <Button
          type="button"
          colorStyle="primary"
          disabled={isSubmitting}
          sx={{ width: '100%' }}
          onClick={handleContinue}
        >
          {isSubmitting ? 'Procesando...' : 'Firmar pagaré'}
        </Button>
      </Box>
    </Card>
  );
}
