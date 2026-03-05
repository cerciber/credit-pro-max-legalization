import { EndpointConfig } from '../endpoints';

export const CLIENT_ENDPOINTS_CONFIG: EndpointConfig[] = [
  {
    path: '/otc',
    method: 'POST',
    isPrivate: true,
    roles: ['admin', 'client'],
  },
  {
    path: '/api/legalization',
    method: 'POST',
    isPrivate: true,
    roles: ['admin', 'client'],
  },
];
