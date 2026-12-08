export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'O+' | 'O-' | 'AB+' | 'AB-';
export type Component = 'Whole Blood' | 'RBC' | 'Platelets' | 'Plasma' | 'Cryoprecipitate';
export type AvailabilityState = 'available' | 'limited' | 'unavailable';
export type OrganizationType = 'blood_bank' | 'hospital';
export type UserRole = 'patient' | 'hospital' | 'blood_bank' | 'donor' | 'admin';
export type UrgencyLevel = 'urgent' | 'critical' | 'asap' | 'within_3h' | 'today' | 'tomorrow';
export type RequestStatus = 'created' | 'searching' | 'source_found' | 'confirmation_required' | 'confirmed' | 'collection' | 'completed' | 'cancelled';
export type ReservationStatus = 'pending' | 'accepted' | 'temp_reserved' | 'rejected' | 'completed';
export type VerificationStatus = 'pending' | 'verified' | 'needs_review';

export interface InventoryItem {
  bloodGroup: BloodGroup;
  component: Component;
  units: number;
  lastUpdated: string;
  expiryDays?: number;
}

export interface BloodSource {
  id: string;
  name: string;
  type: OrganizationType;
  verified: boolean;
  address: string;
  city: string;
  distance: number;
  operatingHours: string;
  emergencyAvailable: boolean;
  phone: string;
  email: string;
  inventory: InventoryItem[];
  lastInventoryUpdate: string;
  lat: number;
  lng: number;
  confidence: number;
}

export interface BloodRequest {
  id: string;
  bloodGroup: BloodGroup;
  component: Component;
  units: number;
  hospital: string;
  location: string;
  urgency: UrgencyLevel;
  status: RequestStatus;
  createdAt: string;
  patientRefId: string;
  department?: string;
  notes?: string;
  sourceId?: string;
  timeline: { status: RequestStatus; label: string; timestamp: string; done: boolean }[];
}

export interface Donor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  city: string;
  area: string;
  distance: number;
  available: boolean;
  emergencyNotifications: boolean;
  verified: boolean;
  lastDonationDate: string;
  totalDonations: number;
  age: number;
}

export interface DonorNotification {
  id: string;
  type: 'emergency' | 'availability' | 'hospital_request' | 'reservation' | 'shortage';
  title: string;
  message: string;
  bloodGroup: BloodGroup;
  area: string;
  units: number;
  timestamp: string;
  read: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'emergency' | 'availability' | 'hospital_request' | 'reservation' | 'shortage';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface ExpiryItem {
  id: string;
  bloodGroup: BloodGroup;
  component: Component;
  units: number;
  expiryDays: number;
  priority: 'review' | 'urgent' | 'normal';
}

export interface ShortageAlert {
  id: string;
  bloodGroup: BloodGroup;
  city: string;
  status: 'critical' | 'limited' | 'stable';
  units: number;
  message: string;
}

export interface OrganizationRegistration {
  id: string;
  name: string;
  type: OrganizationType;
  city: string;
  contact: string;
  representative: string;
  verificationStatus: VerificationStatus;
  submittedDate: string;
  documents: string[];
}

export interface AnalyticsDataPoint {
  label: string;
  value: number;
}
