export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const USER_ROLES = {
  CAT_ADMIN: 'ROLE_CAT_ADMIN' as const,
  DEALER: 'ROLE_DEALER' as const,
  CUSTOMER: 'ROLE_CUSTOMER' as const,
};

export const STATUS_COLORS = {
  AVAILABLE: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  RENTED: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  MAINTENANCE: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  IN_TRANSIT: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  OUT_OF_SERVICE: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};
