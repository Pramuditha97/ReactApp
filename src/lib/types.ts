export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
  role: 'Dispatcher' | 'Technician' | 'Admin';
};

export type Customer = {
  id: string;
  name:string;
  address: string;
};

export type JobStatus = 'Scheduled' | 'In-Progress' | 'On Hold' | 'Completed' | 'QA Review' | 'Closed';

export type Part = {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  price: number;
};

export type TimeEntry = {
  id: string;
  technicianId: string;
  startTime: string;
  endTime: string | null;
  duration: number; // in seconds
};

export type Note = {
  id: string;
  technicianId: string;
  content: string;
  timestamp: string;
};

export type Job = {
  id: string;
  title: string;
  description: string;
  customer: Customer;
  assignedTechnicians: User[];
  status: JobStatus;
  priority: 'Low' | 'Medium' | 'High';
  scheduledDate: string;
  createdDate: string;
  partsUsed: Part[];
  timeEntries: TimeEntry[];
  notes: Note[];
};

export type InventoryItem = {
  id: string;
  name: string;
  sku: string;
  category: string;
  subcategory: string;
  quantity: number;
};
