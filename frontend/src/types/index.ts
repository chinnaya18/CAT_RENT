export type UserRole = 'ROLE_CUSTOMER' | 'ROLE_CAT_ADMIN' | 'ROLE_DEALER';

export interface User {
  id: number;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  roles: UserRole[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  role: UserRole | null;
}

export type EquipmentStatus = 'AVAILABLE' | 'RENTED' | 'MAINTENANCE' | 'IN_TRANSIT' | 'OUT_OF_SERVICE';

export interface Equipment {
  id: number;
  serialNumber: string;
  modelName: string;
  equipmentTypeId: number;
  equipmentCategoryName: string;
  dealerId: number;
  dealershipName: string;
  status: EquipmentStatus;
  currentLatitude: number;
  currentLongitude: number;
  totalHoursOperated: number;
  fuelLevelPercent: number;
  dailyRate: number;
}

export type RentalStatus = 'PENDING' | 'APPROVED' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'REJECTED';

export interface Rental {
  id: number;
  rentalCode: string;
  customerId: number;
  customerCompanyName: string;
  equipmentId: number;
  equipmentModelName: string;
  siteId?: number;
  siteName?: string;
  startDate: string;
  endDate: string;
  status: RentalStatus;
  totalCost: number;
}

export interface TelemetryLog {
  id: number;
  equipmentId: number;
  logTime: string;
  engineTemp: number;
  oilPressure: number;
  hydraulicPressure: number;
  batteryVoltage: number;
  errorCodes?: string;
}

export interface NotificationItem {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ALERT' | 'MAINTENANCE_DUE' | 'RENTAL_EXPIRING';
  isRead: boolean;
  createdAt: string;
}

export interface AIInsight {
  responseText: string;
  modelUsed: string;
  confidenceScore: number;
}

export interface MapMarker {
  id: number;
  title: string;
  lat: number;
  lng: number;
  status: EquipmentStatus;
  details?: string;
}
