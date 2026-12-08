import type {
  BloodSource, BloodRequest, Donor, DonorNotification, NotificationItem,
  ExpiryItem, ShortageAlert, OrganizationRegistration, BloodGroup, Component,
} from '@/types';

export const BLOOD_GROUPS: BloodGroup[] = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
export const COMPONENTS: Component[] = ['Whole Blood', 'RBC', 'Platelets', 'Plasma', 'Cryoprecipitate'];
export const CITIES = ['Bhopal', 'Indore', 'Raipur', 'Nagpur', 'Delhi'];
export const SEARCH_RADII = ['5 km', '10 km', '25 km', '50 km', 'Entire City', 'Nearby Districts'];
export const URGENCY_OPTIONS = [
  { value: 'asap', label: 'ASAP' },
  { value: 'within_3h', label: 'Within 3 hours' },
  { value: 'today', label: 'Today' },
  { value: 'tomorrow', label: 'Tomorrow' },
] as const;

function minsAgo(m: number) {
  return `${m} min ago`;
}

function buildInventory(items: Partial<Record<BloodGroup, Partial<Record<Component, number>>>>) {
  const result: { bloodGroup: BloodGroup; component: Component; units: number; lastUpdated: string }[] = [];
  (Object.keys(items) as BloodGroup[]).forEach(bg => {
    const comps = items[bg]!;
    (Object.keys(comps) as Component[]).forEach(comp => {
      result.push({ bloodGroup: bg, component: comp, units: comps[comp]!, lastUpdated: minsAgo(6) });
    });
  });
  return result;
}

export const bloodSources: BloodSource[] = [
  {
    id: 'src-001',
    name: 'Sunrise Blood Bank',
    type: 'blood_bank',
    verified: true,
    address: '12 MP Nagar, Zone 1',
    city: 'Bhopal',
    distance: 2.4,
    operatingHours: '24/7',
    emergencyAvailable: true,
    phone: '+91 755 1234 567',
    email: 'contact@sunriseblood.example',
    lat: 23.2599,
    lng: 77.4126,
    confidence: 92,
    lastInventoryUpdate: minsAgo(6),
    inventory: buildInventory({
      'A+': { 'Whole Blood': 8, 'RBC': 6, 'Platelets': 3, 'Plasma': 5 },
      'A-': { 'Whole Blood': 2, 'RBC': 1, 'Plasma': 2 },
      'B+': { 'Whole Blood': 10, 'RBC': 6, 'Platelets': 4, 'Plasma': 7 },
      'B-': { 'Whole Blood': 1, 'RBC': 1 },
      'O+': { 'Whole Blood': 14, 'RBC': 12, 'Platelets': 5, 'Plasma': 8 },
      'O-': { 'Whole Blood': 0, 'RBC': 0 },
      'AB+': { 'Whole Blood': 4, 'Plasma': 3 },
      'AB-': { 'Whole Blood': 1, 'Plasma': 1 },
    }),
  },
  {
    id: 'src-002',
    name: 'CityCare Hospital',
    type: 'hospital',
    verified: true,
    address: '45 New Market Road',
    city: 'Bhopal',
    distance: 6.8,
    operatingHours: '24/7 Emergency',
    emergencyAvailable: true,
    phone: '+91 755 9876 543',
    email: 'bloodcell@citycare.example',
    lat: 23.2475,
    lng: 77.4010,
    confidence: 78,
    lastInventoryUpdate: minsAgo(11),
    inventory: buildInventory({
      'A+': { 'Whole Blood': 5, 'RBC': 3 },
      'A-': { 'Whole Blood': 1 },
      'B+': { 'Whole Blood': 3, 'RBC': 2 },
      'O+': { 'Whole Blood': 8, 'RBC': 6, 'Platelets': 2 },
      'O-': { 'Whole Blood': 1, 'RBC': 1 },
      'AB+': { 'Whole Blood': 2 },
    }),
  },
  {
    id: 'src-003',
    name: 'LifeLine Blood Centre',
    type: 'blood_bank',
    verified: false,
    address: '78 Arera Hills',
    city: 'Bhopal',
    distance: 9.2,
    operatingHours: '8 AM - 10 PM',
    emergencyAvailable: false,
    phone: '+91 755 5555 000',
    email: 'info@lifelineblood.example',
    lat: 23.2620,
    lng: 77.3980,
    confidence: 55,
    lastInventoryUpdate: minsAgo(45),
    inventory: buildInventory({
      'A+': { 'Whole Blood': 2, 'Plasma': 1 },
      'B+': { 'Whole Blood': 0, 'RBC': 0 },
      'O+': { 'Whole Blood': 3, 'RBC': 2 },
    }),
  },
  {
    id: 'src-004',
    name: 'Metro Hospital',
    type: 'hospital',
    verified: true,
    address: '101 MG Road',
    city: 'Indore',
    distance: 12.5,
    operatingHours: '24/7 Emergency',
    emergencyAvailable: true,
    phone: '+91 731 2222 111',
    email: 'bloodcell@metrohospital.example',
    lat: 22.7196,
    lng: 75.8577,
    confidence: 85,
    lastInventoryUpdate: minsAgo(4),
    inventory: buildInventory({
      'A+': { 'Whole Blood': 6, 'RBC': 4, 'Platelets': 3 },
      'B+': { 'Whole Blood': 8, 'RBC': 5, 'Platelets': 2, 'Plasma': 4 },
      'O+': { 'Whole Blood': 10, 'RBC': 7, 'Plasma': 5 },
      'O-': { 'Whole Blood': 2, 'RBC': 1 },
      'AB+': { 'Whole Blood': 3, 'Plasma': 2 },
    }),
  },
  {
    id: 'src-005',
    name: 'Jeevan Medical Centre',
    type: 'hospital',
    verified: true,
    address: '34 Civil Lines',
    city: 'Raipur',
    distance: 15.0,
    operatingHours: '24/7 Emergency',
    emergencyAvailable: true,
    phone: '+91 771 3333 222',
    email: 'contact@jeevanmedical.example',
    lat: 21.2514,
    lng: 81.6296,
    confidence: 81,
    lastInventoryUpdate: minsAgo(8),
    inventory: buildInventory({
      'A+': { 'Whole Blood': 4, 'RBC': 2 },
      'B+': { 'Whole Blood': 6, 'RBC': 4, 'Platelets': 3, 'Plasma': 3 },
      'O+': { 'Whole Blood': 9, 'RBC': 6, 'Plasma': 4 },
      'AB+': { 'Whole Blood': 2, 'Plasma': 1 },
    }),
  },
  {
    id: 'src-006',
    name: 'Hope Blood Bank',
    type: 'blood_bank',
    verified: true,
    address: '56 Sitabuldi',
    city: 'Nagpur',
    distance: 22.3,
    operatingHours: '24/7',
    emergencyAvailable: true,
    phone: '+91 712 4444 333',
    email: 'info@hopeblood.example',
    lat: 21.1458,
    lng: 79.0882,
    confidence: 88,
    lastInventoryUpdate: minsAgo(3),
    inventory: buildInventory({
      'A+': { 'Whole Blood': 7, 'RBC': 5, 'Platelets': 2, 'Plasma': 4 },
      'A-': { 'Whole Blood': 2, 'RBC': 1, 'Plasma': 1 },
      'B+': { 'Whole Blood': 9, 'RBC': 7, 'Platelets': 5, 'Plasma': 6 },
      'B-': { 'Whole Blood': 1, 'RBC': 1 },
      'O+': { 'Whole Blood': 12, 'RBC': 10, 'Platelets': 4, 'Plasma': 7 },
      'O-': { 'Whole Blood': 1, 'RBC': 1, 'Plasma': 1 },
      'AB+': { 'Whole Blood': 3, 'Plasma': 2 },
      'AB-': { 'Whole Blood': 1 },
    }),
  },
];

export const demoRequests: BloodRequest[] = [
  {
    id: 'JD-2026-10482',
    bloodGroup: 'B+',
    component: 'RBC',
    units: 2,
    hospital: 'CityCare Hospital',
    location: 'Bhopal',
    urgency: 'critical',
    status: 'confirmation_required',
    createdAt: '2026-09-24T08:30:00Z',
    patientRefId: 'PAT-29384',
    department: 'ICU',
    sourceId: 'src-001',
    timeline: [
      { status: 'created', label: 'Request Created', timestamp: '08:30 AM', done: true },
      { status: 'searching', label: 'Searching Sources', timestamp: '08:31 AM', done: true },
      { status: 'source_found', label: 'Potential Source Found', timestamp: '08:33 AM', done: true },
      { status: 'confirmation_required', label: 'Confirmation Required', timestamp: '08:34 AM', done: true },
      { status: 'collection', label: 'Collection / Issue Process', timestamp: '—', done: false },
      { status: 'completed', label: 'Completed', timestamp: '—', done: false },
    ],
  },
  {
    id: 'JD-2026-10479',
    bloodGroup: 'O-',
    component: 'Whole Blood',
    units: 3,
    hospital: 'Metro Hospital',
    location: 'Indore',
    urgency: 'urgent',
    status: 'searching',
    createdAt: '2026-09-24T09:15:00Z',
    patientRefId: 'PAT-29401',
    department: 'Emergency',
    timeline: [
      { status: 'created', label: 'Request Created', timestamp: '09:15 AM', done: true },
      { status: 'searching', label: 'Searching Sources', timestamp: '09:16 AM', done: true },
      { status: 'source_found', label: 'Potential Source Found', timestamp: '—', done: false },
      { status: 'confirmation_required', label: 'Confirmation Required', timestamp: '—', done: false },
      { status: 'collection', label: 'Collection / Issue Process', timestamp: '—', done: false },
      { status: 'completed', label: 'Completed', timestamp: '—', done: false },
    ],
  },
  {
    id: 'JD-2026-10475',
    bloodGroup: 'A+',
    component: 'Platelets',
    units: 4,
    hospital: 'Jeevan Medical Centre',
    location: 'Raipur',
    urgency: 'today',
    status: 'completed',
    createdAt: '2026-09-23T14:00:00Z',
    patientRefId: 'PAT-29356',
    department: 'Oncology',
    sourceId: 'src-005',
    timeline: [
      { status: 'created', label: 'Request Created', timestamp: '02:00 PM', done: true },
      { status: 'searching', label: 'Searching Sources', timestamp: '02:01 PM', done: true },
      { status: 'source_found', label: 'Potential Source Found', timestamp: '02:04 PM', done: true },
      { status: 'confirmation_required', label: 'Confirmation Required', timestamp: '02:06 PM', done: true },
      { status: 'collection', label: 'Collection / Issue Process', timestamp: '03:30 PM', done: true },
      { status: 'completed', label: 'Completed', timestamp: '04:45 PM', done: true },
    ],
  },
];

export const demoDonors: Donor[] = [
  { id: 'd-001', name: 'Aman', bloodGroup: 'B+', city: 'Bhopal', area: 'MP Nagar', distance: 3.0, available: true, emergencyNotifications: true, verified: true, lastDonationDate: '2026-03-15', totalDonations: 5, age: 28 },
  { id: 'd-002', name: 'Priya', bloodGroup: 'B+', city: 'Bhopal', area: 'Arera Hills', distance: 5.5, available: true, emergencyNotifications: true, verified: true, lastDonationDate: '2026-01-20', totalDonations: 3, age: 26 },
  { id: 'd-003', name: 'Rahul', bloodGroup: 'O-', city: 'Bhopal', area: 'Kolar Road', distance: 7.2, available: true, emergencyNotifications: false, verified: true, lastDonationDate: '2025-12-10', totalDonations: 8, age: 32 },
  { id: 'd-004', name: 'Sneha', bloodGroup: 'A+', city: 'Indore', area: 'Vijay Nagar', distance: 11.0, available: false, emergencyNotifications: true, verified: true, lastDonationDate: '2026-05-01', totalDonations: 2, age: 24 },
  { id: 'd-005', name: 'Vikram', bloodGroup: 'B+', city: 'Bhopal', area: 'Shahpura', distance: 4.8, available: true, emergencyNotifications: true, verified: false, lastDonationDate: '2026-02-28', totalDonations: 4, age: 30 },
  { id: 'd-006', name: 'Anjali', bloodGroup: 'O+', city: 'Bhopal', area: 'Bittan Market', distance: 6.0, available: true, emergencyNotifications: true, verified: true, lastDonationDate: '2026-04-12', totalDonations: 6, age: 29 },
];

export const demoDonorNotifications: DonorNotification[] = [
  {
    id: 'n-001', type: 'emergency', title: 'Emergency Blood Request',
    message: 'B+ blood needed for a patient at CityCare Hospital.', bloodGroup: 'B+',
    area: 'Bhopal', units: 2, timestamp: '5 min ago', read: false,
  },
  {
    id: 'n-002', type: 'availability', title: 'Availability Update',
    message: 'O- stock restored at Sunrise Blood Bank.', bloodGroup: 'O-',
    area: 'Bhopal', units: 0, timestamp: '1 hr ago', read: false,
  },
  {
    id: 'n-003', type: 'hospital_request', title: 'Hospital Request',
    message: 'Metro Hospital is looking for AB+ plasma donors.', bloodGroup: 'AB+',
    area: 'Indore', units: 1, timestamp: '3 hr ago', read: true,
  },
];

export const demoNotifications: NotificationItem[] = [
  { id: 'n1', type: 'emergency', title: 'Emergency Request Created', message: 'Request JD-2026-10482 for B+ RBC has been created.', timestamp: '5 min ago', read: false },
  { id: 'n2', type: 'availability', title: 'Inventory Updated', message: 'Sunrise Blood Bank updated inventory 6 min ago.', timestamp: '6 min ago', read: false },
  { id: 'n3', type: 'reservation', title: 'Reservation Status', message: 'Your reservation request has been accepted.', timestamp: '20 min ago', read: false },
  { id: 'n4', type: 'shortage', title: 'Shortage Alert', message: 'O- stock is critically low in Bhopal region.', timestamp: '1 hr ago', read: true },
  { id: 'n5', type: 'hospital_request', title: 'New Hospital Request', message: 'CityCare Hospital requested 2 units B+ RBC.', timestamp: '2 hr ago', read: true },
];

export const demoExpiryItems: ExpiryItem[] = [
  { id: 'e1', bloodGroup: 'B+', component: 'RBC', units: 4, expiryDays: 2, priority: 'review' },
  { id: 'e2', bloodGroup: 'O+', component: 'Platelets', units: 3, expiryDays: 1, priority: 'urgent' },
  { id: 'e3', bloodGroup: 'A+', component: 'RBC', units: 2, expiryDays: 5, priority: 'review' },
  { id: 'e4', bloodGroup: 'O-', component: 'Whole Blood', units: 1, expiryDays: 3, priority: 'review' },
  { id: 'e5', bloodGroup: 'AB+', component: 'Plasma', units: 3, expiryDays: 14, priority: 'normal' },
];

export const demoShortageAlerts: ShortageAlert[] = [
  { id: 'sa1', bloodGroup: 'O-', city: 'Bhopal', status: 'critical', units: 0, message: 'O- stock is critically low in the selected demo region.' },
  { id: 'sa2', bloodGroup: 'A-', city: 'Bhopal', status: 'limited', units: 1, message: 'A- inventory is limited.' },
  { id: 'sa3', bloodGroup: 'O+', city: 'Bhopal', status: 'stable', units: 12, message: 'O+ inventory is currently stable.' },
  { id: 'sa4', bloodGroup: 'B-', city: 'Indore', status: 'critical', units: 0, message: 'B- stock is critically low in Indore.' },
  { id: 'sa5', bloodGroup: 'AB-', city: 'Nagpur', status: 'limited', units: 1, message: 'AB- inventory is limited in Nagpur.' },
];

export const demoOrganizations: OrganizationRegistration[] = [
  { id: 'o1', name: 'Sunrise Blood Bank', type: 'blood_bank', city: 'Bhopal', contact: '+91 755 1234 567', representative: 'Dr. Anita Verma', verificationStatus: 'verified', submittedDate: '2026-08-15', documents: ['License.pdf', 'NABL Certificate.pdf'] },
  { id: 'o2', name: 'CityCare Hospital', type: 'hospital', city: 'Bhopal', contact: '+91 755 9876 543', representative: 'Dr. Rajesh Kumar', verificationStatus: 'verified', submittedDate: '2026-08-20', documents: ['Hospital License.pdf'] },
  { id: 'o3', name: 'LifeLine Blood Centre', type: 'blood_bank', city: 'Bhopal', contact: '+91 755 5555 000', representative: 'Dr. Meera Singh', verificationStatus: 'pending', submittedDate: '2026-09-20', documents: ['Application.pdf'] },
  { id: 'o4', name: 'Metro Hospital', type: 'hospital', city: 'Indore', contact: '+91 731 2222 111', representative: 'Dr. Sunil Gupta', verificationStatus: 'verified', submittedDate: '2026-08-25', documents: ['License.pdf', 'Fire Safety.pdf'] },
  { id: 'o5', name: 'GreenCity Blood Bank', type: 'blood_bank', city: 'Raipur', contact: '+91 771 6666 777', representative: 'Dr. Pooja Rao', verificationStatus: 'needs_review', submittedDate: '2026-09-18', documents: ['License.pdf'] },
  { id: 'o6', name: 'Hope Blood Bank', type: 'blood_bank', city: 'Nagpur', contact: '+91 712 4444 333', representative: 'Dr. Amit Patel', verificationStatus: 'verified', submittedDate: '2026-08-10', documents: ['License.pdf', 'NABL Certificate.pdf'] },
];

// Analytics demo data
export const demandTrendData = [
  { month: 'Apr', requests: 45, fulfilled: 40 },
  { month: 'May', requests: 52, fulfilled: 48 },
  { month: 'Jun', requests: 38, fulfilled: 35 },
  { month: 'Jul', requests: 61, fulfilled: 55 },
  { month: 'Aug', requests: 73, fulfilled: 65 },
  { month: 'Sep', requests: 68, fulfilled: 60 },
];

export const bloodGroupDemandData = [
  { name: 'O+', value: 32, fill: '#22c55e' },
  { name: 'B+', value: 24, fill: '#dc2626' },
  { name: 'A+', value: 18, fill: '#f59e0b' },
  { name: 'AB+', value: 8, fill: '#3b82f6' },
  { name: 'O-', value: 7, fill: '#8b5cf6' },
  { name: 'B-', value: 5, fill: '#ec4899' },
  { name: 'A-', value: 4, fill: '#14b8a6' },
  { name: 'AB-', value: 2, fill: '#64748b' },
];

export const componentDemandData = [
  { component: 'Whole Blood', units: 120 },
  { component: 'RBC', units: 95 },
  { component: 'Platelets', units: 60 },
  { component: 'Plasma', units: 45 },
  { component: 'Cryoprecipitate', units: 18 },
];

export const emergencyTrendData = [
  { day: 'Mon', emergencies: 5, responses: 4 },
  { day: 'Tue', emergencies: 8, responses: 7 },
  { day: 'Wed', emergencies: 3, responses: 3 },
  { day: 'Thu', emergencies: 10, responses: 8 },
  { day: 'Fri', emergencies: 7, responses: 6 },
  { day: 'Sat', emergencies: 12, responses: 10 },
  { day: 'Sun', emergencies: 6, responses: 5 },
];

export const inventoryFreshnessData = [
  { label: '< 1 hr', value: 35 },
  { label: '1-6 hr', value: 28 },
  { label: '6-24 hr', value: 18 },
  { label: '> 24 hr', value: 9 },
];

export const regionalData = [
  { city: 'Bhopal', totalUnits: 48, critical: 2, stable: 5 },
  { city: 'Indore', totalUnits: 62, critical: 1, stable: 6 },
  { city: 'Raipur', totalUnits: 34, critical: 1, stable: 4 },
  { city: 'Nagpur', totalUnits: 55, critical: 0, stable: 7 },
  { city: 'Delhi', totalUnits: 78, critical: 3, stable: 5 },
];

export const hospitalNetworkData = [
  { id: 'src-002', name: 'CityCare Hospital', units: 4, bloodGroup: 'B+' as BloodGroup, distance: 6.8 },
  { id: 'src-004', name: 'Metro Hospital', units: 2, bloodGroup: 'B+' as BloodGroup, distance: 12.5 },
  { id: 'src-005', name: 'Jeevan Medical Centre', units: 0, bloodGroup: 'B+' as BloodGroup, distance: 15.0 },
];

export const adminStats = {
  registeredHospitals: 4,
  registeredBloodBanks: 5,
  verifiedDonors: 128,
  activeRequests: 12,
  emergencyRequests: 3,
  networkCoverage: '5 Cities',
};

export function getSourceById(id: string): BloodSource | undefined {
  return bloodSources.find(s => s.id === id);
}

export function getRequestById(id: string): BloodRequest | undefined {
  return demoRequests.find(r => r.id === id);
}
