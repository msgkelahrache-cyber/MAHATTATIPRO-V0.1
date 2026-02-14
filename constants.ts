
import { UserRole, FuelStock, LubricantStock, User } from './types';

export const DEFAULT_USERS: User[] = [
  { id: '1', name: 'Admin PetrolHub', role: UserRole.ADMIN, username: 'admin', password: '1234' },
  { id: '2', name: 'Gérant Station', role: UserRole.GERANT, username: 'gerant', password: '123' },
];

export const MOCK_FUEL_STOCKS: FuelStock[] = [
  { id: 't1', code: 'CUVE-SP-01', type: 'Sans Plomb', capacity: 20000, currentLevel: 12500, unit: 'L', vatRate: 10 },
  { id: 't2', code: 'CUVE-GO-02', type: 'Gasoil', capacity: 30000, currentLevel: 18000, unit: 'L', vatRate: 10 },
];

export const MOCK_LUBRICANTS: LubricantStock[] = [
  { id: 'l1', code: 'TOT-9000', name: 'Quartz 9000 5W40', brand: 'Total', quantity: 45, minThreshold: 10, pricePerUnit: 125, vatRate: 20 },
  { id: 'l2', code: 'SHL-HLX', name: 'Helix Ultra 5W30', brand: 'Shell', quantity: 8, minThreshold: 15, pricePerUnit: 140, vatRate: 20 },
];
