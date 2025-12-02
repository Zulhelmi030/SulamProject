export interface Farmer {
  id: string;
  name: string;
  icNumber: string;
  phone: string;
  email: string;
  address: string;
  farmSize: number;
  location: {
    lat: number;
    lng: number;
    name: string;
  };
  soilType: string;
  profilePhoto?: string;
  farmPhotos: string[];
  certifications: string[];
  registrationDate: string;
}

export interface Batch {
  id: string;
  farmerId: string;
  plantingDate: string;
  location: string;
  status: 'Planted' | 'Growing' | 'Ready for Harvest' | 'Harvested' | 'Archived';
  currentStage: string;
  estimatedHarvestDate: string;
  actualHarvestDate?: string;
  photos: string[];
  notes: string;
}

export interface Activity {
  id: string;
  batchId: string;
  type: 'Fertilizer' | 'Pesticide' | 'Irrigation' | 'Other';
  date: string;
  productName: string;
  quantity: number;
  unit: string;
  applicationMethod: string;
  notes: string;
  photos: string[];
}

export interface Harvest {
  id: string;
  batchId: string;
  harvestDate: string;
  weight: number;
  count: number;
  boxes: number;
  qualityGrades: {
    gradeA: number;
    gradeB: number;
    gradeC: number;
  };
  destination: string;
  buyer: string;
  harvestTeam: string;
  photos: string[];
  notes: string;
}

export interface QRCode {
  id: string;
  type: 'Farmer' | 'Batch' | 'Product';
  entityId: string;
  generatedDate: string;
  qrData: string;
  style: {
    size: number;
    color: string;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'farmer' | 'admin';
  farmerId?: string;
}
