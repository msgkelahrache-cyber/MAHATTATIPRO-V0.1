
export enum UserRole {
  ADMIN = 'ADMIN',
  GERANT = 'GERANT',
  AGENT_SAISIE = 'AGENT_SAISIE',
  COMPTABLE = 'COMPTABLE'
}

export enum InvoiceType {
  SALE = 'SALE',
  PURCHASE = 'PURCHASE'
}

export type DocumentCategory = 'DEVIS' | 'BL' | 'BR' | 'INVOICE';

export enum FuelType {
  GASOIL_50 = 'GASOIL 50',
  SANS_PLOMB = 'SANS PLOMB',
  EXCELLIUM = 'EXCELLIUM',
  GASOIL = 'GASOIL'
}

export type PaymentMethod = 'ESPECES' | 'CARTE_BANCAIRE' | 'CARTE_CARBURANT' | 'CHEQUE' | 'VIREMENT' | 'CREDIT' | string;

export interface PaymentMethodConfig {
  id: string;
  label: string;
  isActive: boolean;
  isSystem?: boolean;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  username: string;
  password?: string;
}

export interface BankAccount {
  id: string;
  name: string;
  rib: string;
  balance: number;
}

export interface StationConfig {
  businessName: string; // Raison Sociale (SARL, etc.)
  stationName: string;  // Nom de l'enseigne (Station X)
  address: string;
  city: string;
  currency: string;
  ice: string;
  if_number: string;
  rc: string;
  tp: string;
  cnss: string;
  vatRateFuel: number;      
  vatRateLubricant: number; 
  vatRateService: number;   
}

export interface FuelStock {
  id: string;
  code: string;
  type: string;
  capacity: number;
  currentLevel: number;
  unit: string;
  vatRate: number;
}

export interface Pump {
  id: string;
  name?: string;
  fuelType?: string;
  lastIndex?: number;
  tankId?: string;
  status?: 'Active' | 'Idle' | 'Maintenance';
  lastUsed?: string;
}

export interface LubricantStock {
  id: string;
  code: string;
  name: string;
  brand: string;
  quantity: number;
  minThreshold: number;
  pricePerUnit: number;
  vatRate: number;
}

export interface AccountCustomer {
  id: string;
  name: string;
  contact: string;
  balance: number;
  limit: number;
  ice?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact: string;
  balance: number; 
  ice?: string;
  category: 'PETROLIER' | 'LUBRIFIANT' | 'SERVICES' | 'AUTRE';
}

export interface Expense {
  id: string;
  date: string;
  category: string;
  amount: number;
  description: string;
  paymentMethod: 'ESPECES' | 'CHEQUE' | 'VIREMENT' | 'CARTE';
  recordedBy: string;
}

export interface Payment {
  id: string;
  date: string;
  partnerId: string;
  partnerName: string;
  amount: number;
  method: PaymentMethod;
  type: 'RECETTE' | 'DEPENSE';
  reference?: string;
  bankAccountId?: string;
}

export interface InvoiceItem {
  id: string;
  productId: string;
  productName: string;
  category: 'FUEL' | 'LUBRICANT' | 'WASH' | 'OTHER';
  quantity: number;
  unitPrice: number;
  vatRate: number;
  total: number;
}

export interface Invoice {
  id: string;
  type: InvoiceType;
  category: DocumentCategory;
  date: string;
  partner: string; 
  partnerIce?: string;
  items: InvoiceItem[];
  totalTTC: number;
  totalHT: number;
  totalVAT: number;
  paymentMethod: PaymentMethod;
  status: 'PAID' | 'PENDING';
}

export interface Transaction {
  id: string;
  date: string;
  pump: string;
  fuelType: FuelType | string;
  liters: number;
  pricePerLiter: number;
  totalAmount: number;
  vatAmount: number;
  paymentMethod: string;
  isCompliant?: boolean;
  customerICE?: string;
  total: number;
  status: string;
}

export interface Tank {
  id: string;
  fuelType: FuelType | string;
  capacity: number;
  currentLevel: number;
  lastReading?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  status: 'Online' | 'Offline';
}
