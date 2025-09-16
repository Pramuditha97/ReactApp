import type { User, Customer, Part, Job, JobStatus, InventoryItem } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', email: 'alice.j@example.com', avatarUrl: 'https://picsum.photos/seed/user1/40/40', role: 'Technician' },
  { id: 'user-2', name: 'Bob Williams', email: 'bob.w@example.com', avatarUrl: 'https://picsum.photos/seed/user2/40/40', role: 'Technician' },
  { id: 'user-3', name: 'Charlie Brown', email: 'charlie.b@example.com', avatarUrl: 'https://picsum.photos/seed/user3/40/40', role: 'Dispatcher' },
  { id: 'user-4', name: 'Diana Prince', email: 'diana.p@example.com', avatarUrl: 'https://picsum.photos/seed/user4/40/40', role: 'Admin' },
];

export const customers: Customer[] = [
  { id: 'cust-1', name: 'Global Tech Inc.', address: '123 Tech Park, Silicon Valley' },
  { id: 'cust-2', name: 'Innovate Solutions', address: '456 Innovation Ave, Future City' },
  { id: 'cust-3', name: 'Downtown Cafe', address: '789 Main St, Metroville' },
];

export const parts: Part[] = [
  { id: 'part-1', name: 'Compressor', sku: 'COMP-001', quantity: 1, price: 450.00 },
  { id: 'part-2', name: 'Air Filter', sku: 'FILT-002', quantity: 2, price: 25.50 },
  { id: 'part-3', name: 'Refrigerant R410A (25 lb)', sku: 'REFR-410A', quantity: 1, price: 120.00 },
  { id: 'part-4', name: 'Capacitor 45/5 MFD', sku: 'CAP-455', quantity: 1, price: 35.75 },
];

export const inventory: InventoryItem[] = [
  { id: 'inv-1', name: 'W-Beam 12x26', sku: 'STL-B-W1226', category: 'Structural Steel', subcategory: 'I-Beams', quantity: 50 },
  { id: 'inv-2', name: 'HSS Tube 4x4x1/4', sku: 'STL-T-H4425', category: 'Structural Steel', subcategory: 'HSS Tubing', quantity: 120 },
  { id: 'inv-3', name: 'Hot Rolled Sheet 1/8"', sku: 'STL-S-HR0125', category: 'Sheet & Plate', subcategory: 'Hot Rolled', quantity: 75 },
  { id: 'inv-4', name: 'Diamond Plate 1/4"', sku: 'STL-P-D0250', category: 'Sheet & Plate', subcategory: 'Floor Plate', quantity: 30 },
  { id: 'inv-5', name: 'Seamless Pipe 2" Sch 40', sku: 'STL-P-S240', category: 'Piping', subcategory: 'Seamless', quantity: 200 },
];

// Helper for dependent dropdowns in inventory
const groupedByCategory = inventory.reduce((acc, item) => {
  if (!acc[item.category]) {
    acc[item.category] = {};
  }
  if (!acc[item.category][item.subcategory]) {
    acc[item.category][item.subcategory] = [];
  }
  acc[item.category][item.subcategory].push(item);
  return acc;
}, {} as Record<string, Record<string, InventoryItem[]>>);

export const inventoryCategories = Object.keys(groupedByCategory).map(categoryName => ({
  id: categoryName.toLowerCase().replace(/\s+/g, '-'),
  name: categoryName,
  subcategories: Object.keys(groupedByCategory[categoryName]).map(subcategoryName => ({
    id: subcategoryName.toLowerCase().replace(/\s+/g, '-'),
    name: subcategoryName,
    parts: groupedByCategory[categoryName][subcategoryName].map(part => ({
      id: part.id,
      name: part.name,
    })),
  })),
}));


const jobStatuses: JobStatus[] = ['Scheduled', 'In-Progress', 'Completed', 'On Hold', 'QA Review'];

export const jobs: Job[] = [
  {
    id: 'job-001',
    title: 'HVAC Unit Inspection',
    description: 'Customer reports strange noises from the rooftop HVAC unit. Perform a full inspection, check refrigerant levels, and clean the coils. The unit is a Trane XR16.',
    customer: customers[0],
    assignedTechnicians: [users[0]],
    status: 'Scheduled',
    priority: 'High',
    scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    partsUsed: [],
    timeEntries: [],
    notes: [],
  },
  {
    id: 'job-002',
    title: 'Network Cable Installation',
    description: 'Install new Cat6 ethernet cabling across the second floor of the office. Approximately 10 drops are required. Terminate and test all connections.',
    customer: customers[1],
    assignedTechnicians: [users[1], users[0]],
    status: 'In-Progress',
    priority: 'Medium',
    scheduledDate: new Date().toISOString(),
    createdDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    partsUsed: [{ id: 'part-5', name: 'Cat6 Cable (1000 ft)', sku: 'CBL-CAT6', quantity: 1, price: 150.00 }],
    timeEntries: [
      { id: 'te-1', technicianId: 'user-1', startTime: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), endTime: null, duration: 14400 },
    ],
    notes: [
      { id: 'note-1', technicianId: 'user-1', content: 'Started cable pulling on the west wing. Encountered some conduit blockage, but cleared it.', timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString() },
    ],
  },
  {
    id: 'job-003',
    title: 'Espresso Machine Repair',
    description: 'The La Marzocco espresso machine is not reaching pressure. Suspect a faulty pump or a leak in the system. Please diagnose and repair.',
    customer: customers[2],
    assignedTechnicians: [users[0]],
    status: 'Completed',
    priority: 'High',
    scheduledDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    createdDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    partsUsed: [{ id: 'part-6', name: 'Espresso Pump Motor', sku: 'PUMP-LM-01', quantity: 1, price: 220.00 }],
    timeEntries: [
      { id: 'te-2', technicianId: 'user-0', startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), endTime: new Date(Date.now() - (2 * 24 * 60 * 60 * 1000 - 2.5 * 60 * 60 * 1000)).toISOString(), duration: 9000 },
    ],
    notes: [
      { id: 'note-2', technicianId: 'user-0', content: 'Replaced the main pump. Machine is now holding pressure at 9 bars. Tested with several shots, everything is working correctly. Customer signed off.', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
    ],
  },
   {
    id: 'job-004',
    title: 'Quarterly Fire Extinguisher Check',
    description: 'Perform routine quarterly inspection of all fire extinguishers on site. Check pressure gauges, tags, and physical condition. Update service logs for compliance.',
    customer: customers[0],
    assignedTechnicians: [users[1]],
    status: 'Scheduled',
    priority: 'Low',
    scheduledDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    createdDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    partsUsed: [],
    timeEntries: [],
    notes: [],
  },
  {
    id: 'job-005',
    title: 'Commercial Freezer Malfunction',
    description: 'Walk-in freezer temperature is fluctuating and not holding at the set -10°F. Check compressor, evaporator fans, and door seals. This is urgent as stock is at risk.',
    customer: customers[2],
    assignedTechnicians: [users[0]],
    status: 'On Hold',
    priority: 'High',
    scheduledDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    createdDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    partsUsed: [],
    timeEntries: [
      { id: 'te-3', technicianId: 'user-0', startTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), endTime: new Date(Date.now() - (1 * 24 * 60 * 60 * 1000 - 1.5 * 60 * 60 * 1000)).toISOString(), duration: 5400 },
    ],
    notes: [
      { id: 'note-3', technicianId: 'user-0', content: 'Diagnosed a faulty defrost timer and a worn-out door gasket. Gasket is not in van stock. Ordered part, will return to complete the repair once it arrives. Placed job on hold.', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
    ],
  },
];

// Helper function to find a job by ID
export const getJobById = (id: string): Job | undefined => {
  return jobs.find(job => job.id === id);
}

// Helper function to find a user by ID
export const getUserById = (id: string): User | undefined => {
  return users.find(user => user.id === id);
}
