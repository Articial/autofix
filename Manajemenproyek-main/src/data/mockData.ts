export type JobStatus = 'intake' | 'diagnosed' | 'waiting-parts' | 'in-progress' | 'quality-check' | 'completed' | 'closed';
export type PaymentStatus = 'unpaid' | 'paid' | 'partial';
export type ProcurementStatus = 'requested' | 'ordered' | 'received' | 'cancelled';
export type StockStatus = 'normal' | 'low' | 'out';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  createdAt: string;
}

export interface Vehicle {
  id: string;
  customerId: string;
  plateNumber: string;
  brand: string;
  model: string;
  year: number;
  vin: string;
  color: string;
}

export interface ServiceJob {
  id: string;
  vehicleId: string;
  customerId: string;
  assignedMechanicId: string;
  status: JobStatus;
  diagnosisNotes: string;
  estimatedCompletion: string;
  laborCost: number;
  partsCost: number;
  totalCost: number;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface WorkLog {
  id: string;
  jobId: string;
  userId: string;
  userName: string;
  action: string;
  timestamp: string;
}

export interface PartsUsed {
  id: string;
  jobId: string;
  partId: string;
  quantity: number;
  unitPrice: number;
}

export interface SparePart {
  id: string;
  name: string;
  category: string;
  stockQuantity: number;
  minThreshold: number;
  unitPrice: number;
  supplier: string;
  location: string;
}

export interface StockMovement {
  id: string;
  partId: string;
  type: 'in' | 'out' | 'adjustment';
  quantity: number;
  reason: string;
  userId: string;
  timestamp: string;
}

export interface ProcurementRequest {
  id: string;
  partId: string;
  quantity: number;
  supplierId: string;
  status: ProcurementStatus;
  requestedBy: string;
  requestedAt: string;
  expectedDelivery?: string;
  notes: string;
}

export interface Contract {
  id: string;
  title: string;
  parties: string[];
  scope: string;
  effectiveDate: string;
  expiryDate: string;
  status: 'active' | 'expired' | 'pending';
  attachmentUrl?: string;
}

export interface ActivityLogEntry {
  id: string;
  userId: string;
  userName: string;
  action: string;
  entity: string;
  entityId: string;
  timestamp: string;
  details: string;
}

export interface Mechanic {
  id: string;
  name: string;
  specialization: string;
  status: 'active' | 'on-break' | 'off-duty';
}

// Mock Data
export const customers: Customer[] = [
  { id: 'c1', name: 'Sarah Williams', phone: '+1-555-0101', email: 'sarah.williams@email.com', address: '123 Main St, City', createdAt: '2024-01-15' },
  { id: 'c2', name: 'Robert Chen', phone: '+1-555-0102', email: 'robert.chen@email.com', address: '456 Oak Ave, City', createdAt: '2024-02-20' },
  { id: 'c3', name: 'Emily Rodriguez', phone: '+1-555-0103', email: 'emily.r@email.com', address: '789 Pine Rd, City', createdAt: '2024-03-10' },
  { id: 'c4', name: 'James Anderson', phone: '+1-555-0104', email: 'j.anderson@email.com', address: '321 Elm St, City', createdAt: '2024-04-05' },
  { id: 'c5', name: 'Maria Garcia', phone: '+1-555-0105', email: 'maria.garcia@email.com', address: '654 Maple Dr, City', createdAt: '2024-05-12' },
];

export const vehicles: Vehicle[] = [
  { id: 'v1', customerId: 'c1', plateNumber: 'ABC-1234', brand: 'Toyota', model: 'Camry', year: 2020, vin: '1HGBH41JXMN109186', color: 'Silver' },
  { id: 'v2', customerId: 'c1', plateNumber: 'XYZ-5678', brand: 'Honda', model: 'CR-V', year: 2021, vin: '2HGBH41JXMN109187', color: 'Blue' },
  { id: 'v3', customerId: 'c2', plateNumber: 'DEF-9012', brand: 'Ford', model: 'F-150', year: 2019, vin: '3HGBH41JXMN109188', color: 'Black' },
  { id: 'v4', customerId: 'c3', plateNumber: 'GHI-3456', brand: 'Chevrolet', model: 'Malibu', year: 2022, vin: '4HGBH41JXMN109189', color: 'White' },
  { id: 'v5', customerId: 'c4', plateNumber: 'JKL-7890', brand: 'Nissan', model: 'Altima', year: 2018, vin: '5HGBH41JXMN109190', color: 'Red' },
  { id: 'v6', customerId: 'c5', plateNumber: 'MNO-2468', brand: 'BMW', model: 'X5', year: 2023, vin: '6HGBH41JXMN109191', color: 'Gray' },
];

export const mechanics: Mechanic[] = [
  { id: '2', name: 'Mike Johnson', specialization: 'Engine & Transmission', status: 'active' },
  { id: 'm2', name: 'David Lee', specialization: 'Electrical Systems', status: 'active' },
  { id: 'm3', name: 'Carlos Martinez', specialization: 'Brakes & Suspension', status: 'on-break' },
  { id: 'm4', name: 'Ahmed Hassan', specialization: 'General Maintenance', status: 'active' },
];

export const serviceJobs: ServiceJob[] = [
  {
    id: 'j1',
    vehicleId: 'v1',
    customerId: 'c1',
    assignedMechanicId: '2',
    status: 'in-progress',
    diagnosisNotes: 'Engine oil leak detected. Requires gasket replacement and oil change.',
    estimatedCompletion: '2024-12-18',
    laborCost: 150,
    partsCost: 85,
    totalCost: 235,
    paymentStatus: 'unpaid',
    createdAt: '2024-12-17T08:30:00',
    updatedAt: '2024-12-17T14:20:00',
  },
  {
    id: 'j2',
    vehicleId: 'v3',
    customerId: 'c2',
    assignedMechanicId: 'm2',
    status: 'diagnosed',
    diagnosisNotes: 'Battery weak, alternator needs testing. Headlight bulb replacement needed.',
    estimatedCompletion: '2024-12-19',
    laborCost: 100,
    partsCost: 220,
    totalCost: 320,
    paymentStatus: 'unpaid',
    createdAt: '2024-12-17T09:15:00',
    updatedAt: '2024-12-17T10:45:00',
  },
  {
    id: 'j3',
    vehicleId: 'v4',
    customerId: 'c3',
    assignedMechanicId: 'm3',
    status: 'waiting-parts',
    diagnosisNotes: 'Front brake pads worn out. Rotors need resurfacing. Brake fluid flush recommended.',
    estimatedCompletion: '2024-12-20',
    laborCost: 180,
    partsCost: 340,
    totalCost: 520,
    paymentStatus: 'unpaid',
    createdAt: '2024-12-16T13:00:00',
    updatedAt: '2024-12-17T09:00:00',
  },
  {
    id: 'j4',
    vehicleId: 'v2',
    customerId: 'c1',
    assignedMechanicId: 'm4',
    status: 'completed',
    diagnosisNotes: 'Routine maintenance: oil change, filter replacement, tire rotation.',
    estimatedCompletion: '2024-12-17',
    laborCost: 80,
    partsCost: 65,
    totalCost: 145,
    paymentStatus: 'paid',
    createdAt: '2024-12-16T10:00:00',
    updatedAt: '2024-12-17T15:30:00',
  },
  {
    id: 'j5',
    vehicleId: 'v5',
    customerId: 'c4',
    assignedMechanicId: '2',
    status: 'intake',
    diagnosisNotes: 'Customer reports strange noise from engine. Initial inspection pending.',
    estimatedCompletion: '2024-12-21',
    laborCost: 0,
    partsCost: 0,
    totalCost: 0,
    paymentStatus: 'unpaid',
    createdAt: '2024-12-17T15:45:00',
    updatedAt: '2024-12-17T15:45:00',
  },
  {
    id: 'j6',
    vehicleId: 'v6',
    customerId: 'c5',
    assignedMechanicId: 'm2',
    status: 'quality-check',
    diagnosisNotes: 'AC system not cooling properly. Compressor replaced, refrigerant recharged.',
    estimatedCompletion: '2024-12-18',
    laborCost: 250,
    partsCost: 580,
    totalCost: 830,
    paymentStatus: 'unpaid',
    createdAt: '2024-12-15T11:20:00',
    updatedAt: '2024-12-17T16:00:00',
  },
];

export const spareParts: SparePart[] = [
  { id: 'p1', name: 'Engine Oil Filter', category: 'Filters', stockQuantity: 45, minThreshold: 20, unitPrice: 12.50, supplier: 'AutoParts Plus', location: 'A-12' },
  { id: 'p2', name: 'Brake Pad Set (Front)', category: 'Brakes', stockQuantity: 8, minThreshold: 10, unitPrice: 85.00, supplier: 'Brake Masters', location: 'B-05' },
  { id: 'p3', name: 'Air Filter', category: 'Filters', stockQuantity: 32, minThreshold: 15, unitPrice: 18.75, supplier: 'AutoParts Plus', location: 'A-14' },
  { id: 'p4', name: 'Spark Plugs (Set of 4)', category: 'Ignition', stockQuantity: 5, minThreshold: 8, unitPrice: 42.00, supplier: 'Ignition Pro', location: 'C-08' },
  { id: 'p5', name: 'Battery 12V', category: 'Electrical', stockQuantity: 12, minThreshold: 5, unitPrice: 165.00, supplier: 'PowerCell Inc', location: 'D-02' },
  { id: 'p6', name: 'Wiper Blades (Pair)', category: 'Accessories', stockQuantity: 28, minThreshold: 12, unitPrice: 24.50, supplier: 'AutoParts Plus', location: 'E-10' },
  { id: 'p7', name: 'Coolant (1 Gallon)', category: 'Fluids', stockQuantity: 3, minThreshold: 10, unitPrice: 16.00, supplier: 'Fluid Systems', location: 'F-03' },
  { id: 'p8', name: 'Transmission Fluid', category: 'Fluids', stockQuantity: 18, minThreshold: 8, unitPrice: 28.50, supplier: 'Fluid Systems', location: 'F-05' },
  { id: 'p9', name: 'Headlight Bulb H7', category: 'Lighting', stockQuantity: 15, minThreshold: 10, unitPrice: 22.00, supplier: 'Bright Auto', location: 'G-12' },
  { id: 'p10', name: 'Serpentine Belt', category: 'Engine', stockQuantity: 6, minThreshold: 6, unitPrice: 38.00, supplier: 'Engine Parts Co', location: 'H-07' },
];

export const workLogs: WorkLog[] = [
  { id: 'wl1', jobId: 'j1', userId: '2', userName: 'Mike Johnson', action: 'Started diagnosis', timestamp: '2024-12-17T08:45:00' },
  { id: 'wl2', jobId: 'j1', userId: '2', userName: 'Mike Johnson', action: 'Confirmed oil leak from valve cover gasket', timestamp: '2024-12-17T10:30:00' },
  { id: 'wl3', jobId: 'j1', userId: '2', userName: 'Mike Johnson', action: 'Ordered replacement gasket', timestamp: '2024-12-17T11:00:00' },
  { id: 'wl4', jobId: 'j1', userId: '2', userName: 'Mike Johnson', action: 'Started gasket replacement', timestamp: '2024-12-17T14:20:00' },
  { id: 'wl5', jobId: 'j2', userId: 'm2', userName: 'David Lee', action: 'Tested battery - voltage low', timestamp: '2024-12-17T10:00:00' },
  { id: 'wl6', jobId: 'j2', userId: 'm2', userName: 'David Lee', action: 'Tested alternator - output normal', timestamp: '2024-12-17T10:45:00' },
  { id: 'wl7', jobId: 'j3', userId: 'm3', userName: 'Carlos Martinez', action: 'Measured brake pad thickness - 2mm remaining', timestamp: '2024-12-16T14:00:00' },
  { id: 'wl8', jobId: 'j3', userId: '1', userName: 'John Smith', action: 'Approved procurement request for brake parts', timestamp: '2024-12-17T09:00:00' },
  { id: 'wl9', jobId: 'j4', userId: 'm4', userName: 'Ahmed Hassan', action: 'Completed oil change', timestamp: '2024-12-17T14:00:00' },
  { id: 'wl10', jobId: 'j4', userId: 'm4', userName: 'Ahmed Hassan', action: 'Completed tire rotation', timestamp: '2024-12-17T15:00:00' },
  { id: 'wl11', jobId: 'j4', userId: 'm4', userName: 'Ahmed Hassan', action: 'Job completed - ready for pickup', timestamp: '2024-12-17T15:30:00' },
];

export const partsUsed: PartsUsed[] = [
  { id: 'pu1', jobId: 'j1', partId: 'p1', quantity: 1, unitPrice: 12.50 },
  { id: 'pu2', jobId: 'j4', partId: 'p1', quantity: 1, unitPrice: 12.50 },
  { id: 'pu3', jobId: 'j4', partId: 'p3', quantity: 1, unitPrice: 18.75 },
  { id: 'pu4', jobId: 'j6', partId: 'p5', quantity: 1, unitPrice: 165.00 },
];

export const procurementRequests: ProcurementRequest[] = [
  {
    id: 'pr1',
    partId: 'p2',
    quantity: 15,
    supplierId: '3',
    status: 'ordered',
    requestedBy: 'John Smith',
    requestedAt: '2024-12-16T09:00:00',
    expectedDelivery: '2024-12-19',
    notes: 'Urgent - needed for multiple pending jobs',
  },
  {
    id: 'pr2',
    partId: 'p4',
    quantity: 10,
    supplierId: '3',
    status: 'requested',
    requestedBy: 'Mike Johnson',
    requestedAt: '2024-12-17T11:30:00',
    notes: 'Stock running low',
  },
  {
    id: 'pr3',
    partId: 'p7',
    quantity: 20,
    supplierId: '3',
    status: 'received',
    requestedBy: 'John Smith',
    requestedAt: '2024-12-14T10:00:00',
    expectedDelivery: '2024-12-16',
    notes: 'Restocking coolant inventory',
  },
  {
    id: 'pr4',
    partId: 'p10',
    quantity: 12,
    supplierId: '3',
    status: 'requested',
    requestedBy: 'David Lee',
    requestedAt: '2024-12-17T14:00:00',
    notes: 'Minimum threshold reached',
  },
];

export const contracts: Contract[] = [
  {
    id: 'ct1',
    title: 'Parts Supply Agreement - AutoParts Plus',
    parties: ['Autofix Management System', 'AutoParts Plus Inc'],
    scope: 'Exclusive supplier of filters, fluids, and general maintenance parts. Volume discount of 15% on orders over $1000.',
    effectiveDate: '2024-01-01',
    expiryDate: '2024-12-31',
    status: 'active',
    attachmentUrl: '#',
  },
  {
    id: 'ct2',
    title: 'Service Maintenance Contract - City Fleet',
    parties: ['Autofix Management System', 'City Fleet Management'],
    scope: 'Monthly maintenance services for 25 municipal vehicles. Fixed monthly rate with priority scheduling.',
    effectiveDate: '2024-06-01',
    expiryDate: '2025-05-31',
    status: 'active',
    attachmentUrl: '#',
  },
  {
    id: 'ct3',
    title: 'Brake Parts Supply - Brake Masters',
    parties: ['Autofix Management System', 'Brake Masters Ltd'],
    scope: 'Supply of brake pads, rotors, and brake system components. 30-day payment terms.',
    effectiveDate: '2024-03-15',
    expiryDate: '2025-03-14',
    status: 'active',
    attachmentUrl: '#',
  },
];

export const activityLog: ActivityLogEntry[] = [
  {
    id: 'al1',
    userId: '2',
    userName: 'Mike Johnson',
    action: 'Updated job status',
    entity: 'Service Job',
    entityId: 'j1',
    timestamp: '2024-12-17T14:20:00',
    details: 'Changed status from "diagnosed" to "in-progress"',
  },
  {
    id: 'al2',
    userId: '1',
    userName: 'John Smith',
    action: 'Approved procurement request',
    entity: 'Procurement',
    entityId: 'pr1',
    timestamp: '2024-12-17T09:00:00',
    details: 'Approved order for 15 brake pad sets',
  },
  {
    id: 'al3',
    userId: 'm4',
    userName: 'Ahmed Hassan',
    action: 'Completed service job',
    entity: 'Service Job',
    entityId: 'j4',
    timestamp: '2024-12-17T15:30:00',
    details: 'Marked job as completed - oil change and tire rotation',
  },
  {
    id: 'al4',
    userId: '1',
    userName: 'John Smith',
    action: 'Added new customer',
    entity: 'Customer',
    entityId: 'c5',
    timestamp: '2024-12-17T08:15:00',
    details: 'Created customer profile for Maria Garcia',
  },
  {
    id: 'al5',
    userId: 'm2',
    userName: 'David Lee',
    action: 'Created procurement request',
    entity: 'Procurement',
    entityId: 'pr4',
    timestamp: '2024-12-17T14:00:00',
    details: 'Requested 12 serpentine belts - minimum stock reached',
  },
  {
    id: 'al6',
    userId: '1',
    userName: 'John Smith',
    action: 'Updated inventory',
    entity: 'Inventory',
    entityId: 'p7',
    timestamp: '2024-12-16T16:30:00',
    details: 'Received 20 gallons of coolant from supplier',
  },
];

export const stockMovements: StockMovement[] = [
  { id: 'sm1', partId: 'p1', type: 'out', quantity: 1, reason: 'Used in job j1', userId: '2', timestamp: '2024-12-17T14:30:00' },
  { id: 'sm2', partId: 'p1', type: 'out', quantity: 1, reason: 'Used in job j4', userId: 'm4', timestamp: '2024-12-17T14:00:00' },
  { id: 'sm3', partId: 'p3', type: 'out', quantity: 1, reason: 'Used in job j4', userId: 'm4', timestamp: '2024-12-17T14:10:00' },
  { id: 'sm4', partId: 'p7', type: 'in', quantity: 20, reason: 'Procurement pr3 received', userId: '1', timestamp: '2024-12-16T16:30:00' },
  { id: 'sm5', partId: 'p5', type: 'out', quantity: 1, reason: 'Used in job j6', userId: 'm2', timestamp: '2024-12-17T11:00:00' },
  { id: 'sm6', partId: 'p1', type: 'in', quantity: 50, reason: 'Monthly restock', userId: '1', timestamp: '2024-12-01T10:00:00' },
];
