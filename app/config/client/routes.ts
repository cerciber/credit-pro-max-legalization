import type { RouteConfig } from '../routes';

export const CLIENT_ROUTES_CONFIG: RouteConfig = {
  publicRoutes: {},
  privateRoutes: {
    legalization: {
      path: '/legalization',
      label: 'Legalización',
      roles: ['admin', 'client'],
    },
    finalize: {
      path: '/finalize',
      label: 'Finalizar',
      roles: ['admin', 'client'],
    },
  },
} as const;

export const CLIENT_DEFAULT_ROUTES = {
  privateRoute: CLIENT_ROUTES_CONFIG.privateRoutes.legalization,
};

export const CLIENT_API_ROUTES = {
  otc: '/otc',
  legalization: '/api/legalization',
};
