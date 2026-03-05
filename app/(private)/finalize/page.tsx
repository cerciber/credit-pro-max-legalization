'use client';

import { Box, Typography } from '@mui/material';
import { useEffect } from 'react';
import Card from '@/app/components/Card';
import Button from '@/app/components/Button';

export default function LegalizationFinalizePage(): React.ReactNode {
  useEffect(() => {
    window.parent.postMessage({ type: 'CREDIT_FLOW_READY' }, '*');
  }, []);

  return (
    <Card data-testid="legalization-finalize-page-card">
      <Box sx={{ maxWidth: 560, mx: 'auto' }}>
        <Typography variant="h2" sx={{ mb: 2, textAlign: 'center' }}>
          Camilo, su solicitud se envió correctamente
        </Typography>

        <Typography variant="h6" sx={{ mb: 1 }}>
          Legalización completada
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          Acérquese a cualquiera de nuestras oficinas por su cheque de gerencia.
        </Typography>
        <Typography variant="body2" sx={{ mb: 3 }}>
          El pagaré firmado tendrá vigencia a partir de la fecha del desembolso
          de su crédito.
        </Typography>

        <Button
          type="button"
          colorStyle="primary"
          sx={{ width: '100%' }}
          onClick={() => {
            window.parent.postMessage({ type: 'CREDIT_FLOW_CONTINUE' }, '*');
          }}
        >
          Finalizar
        </Button>
      </Box>
    </Card>
  );
}
