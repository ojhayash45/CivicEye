export type IssueStatus = 'Reported' | 'Assigned' | 'In Progress' | 'Resolved';
export type IssueCategory = 'Garbage Overflow' | 'Pothole' | 'Broken Streetlight' | 'Water Leakage' | 'Illegal Dumping';

export interface Issue {
  id: string;
  type: IssueCategory;
  image?: string;
  confidence: number;
  severity: number;
  latitude: number;
  longitude: number;
  department: string;
  status: IssueStatus;
  description?: string;
  createdAt: string;
  ward: string;
}

export const DEPARTMENTS: Record<IssueCategory, string> = {
  'Garbage Overflow': 'Sanitation Department',
  'Pothole': 'Road Maintenance Department',
  'Broken Streetlight': 'Electrical Department',
  'Water Leakage': 'Water Department',
  'Illegal Dumping': 'Sanitation + Enforcement',
};

export const SAMPLE_ISSUES: Issue[] = [
  {
    id: 'CIV-1001',
    type: 'Pothole',
    confidence: 0.92,
    severity: 8,
    latitude: 12.9716,
    longitude: 77.5946,
    department: 'Road Maintenance Department',
    status: 'Reported',
    ward: 'Ward 5',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    image: 'https://picsum.photos/seed/pothole1/400/300',
  },
  {
    id: 'CIV-1002',
    type: 'Garbage Overflow',
    confidence: 0.88,
    severity: 6,
    latitude: 12.9816,
    longitude: 77.6046,
    department: 'Sanitation Department',
    status: 'Assigned',
    ward: 'Ward 12',
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    image: 'https://picsum.photos/seed/garbage1/400/300',
  },
  {
    id: 'CIV-1003',
    type: 'Broken Streetlight',
    confidence: 0.95,
    severity: 4,
    latitude: 12.9616,
    longitude: 77.5846,
    department: 'Electrical Department',
    status: 'In Progress',
    ward: 'Ward 3',
    createdAt: new Date(Date.now() - 259200000).toISOString(),
    image: 'https://picsum.photos/seed/light1/400/300',
  },
  {
    id: 'CIV-1004',
    type: 'Water Leakage',
    confidence: 0.82,
    severity: 9,
    latitude: 12.9916,
    longitude: 77.6146,
    department: 'Water Department',
    status: 'Reported',
    ward: 'Ward 8',
    createdAt: new Date(Date.now() - 43200000).toISOString(),
    image: 'https://picsum.photos/seed/water1/400/300',
  },
  {
    id: 'CIV-1005',
    type: 'Illegal Dumping',
    confidence: 0.78,
    severity: 7,
    latitude: 12.9516,
    longitude: 77.5746,
    department: 'Sanitation + Enforcement',
    status: 'Resolved',
    ward: 'Ward 15',
    createdAt: new Date(Date.now() - 345600000).toISOString(),
    image: 'https://picsum.photos/seed/dumping1/400/300',
  },
];
