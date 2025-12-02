import { Farmer, Batch, Activity, Harvest } from '../types';

export const mockFarmers: Farmer[] = [
  {
    id: 'F001',
    name: 'Ahmad bin Abdullah',
    icNumber: '720215-10-5432',
    phone: '+60123456789',
    email: 'ahmad@example.com',
    address: 'Lot 123, Kampung Pineapple, 81900 Kota Tinggi, Johor',
    farmSize: 5.5,
    location: {
      lat: 1.7379,
      lng: 103.9023,
      name: 'Kota Tinggi, Johor'
    },
    soilType: 'Sandy Loam',
    farmPhotos: [],
    certifications: ['Organic Certified', 'MyGAP'],
    registrationDate: '2024-01-15'
  },
  {
    id: 'F002',
    name: 'Siti Nurhaliza',
    icNumber: '850408-08-1234',
    phone: '+60198765432',
    email: 'siti@example.com',
    address: 'No 45, Jalan Nenas, 86000 Kluang, Johor',
    farmSize: 8.2,
    location: {
      lat: 2.0303,
      lng: 103.3186,
      name: 'Kluang, Johor'
    },
    soilType: 'Clay Loam',
    farmPhotos: [],
    certifications: ['MyGAP'],
    registrationDate: '2024-02-20'
  }
];

export const mockBatches: Batch[] = [
  {
    id: 'B001',
    farmerId: 'F001',
    plantingDate: '2024-08-15',
    location: 'Field A1',
    status: 'Growing',
    currentStage: 'Vegetative Growth',
    estimatedHarvestDate: '2025-08-15',
    photos: [],
    notes: 'Smooth cayenne variety'
  },
  {
    id: 'B002',
    farmerId: 'F001',
    plantingDate: '2024-06-01',
    location: 'Field A2',
    status: 'Ready for Harvest',
    currentStage: 'Fruit Development',
    estimatedHarvestDate: '2025-06-01',
    photos: [],
    notes: 'MD2 variety'
  },
  {
    id: 'B003',
    farmerId: 'F002',
    plantingDate: '2024-09-10',
    location: 'Field B1',
    status: 'Growing',
    currentStage: 'Early Growth',
    estimatedHarvestDate: '2025-09-10',
    photos: [],
    notes: 'Moris variety'
  }
];

export const mockActivities: Activity[] = [
  {
    id: 'A001',
    batchId: 'B001',
    type: 'Fertilizer',
    date: '2024-09-15',
    productName: 'NPK 15-15-15',
    quantity: 50,
    unit: 'kg',
    applicationMethod: 'Broadcasting',
    notes: 'Applied evenly across field',
    photos: []
  },
  {
    id: 'A002',
    batchId: 'B001',
    type: 'Pesticide',
    date: '2024-10-01',
    productName: 'Organic Neem Oil',
    quantity: 2,
    unit: 'liters',
    applicationMethod: 'Spray',
    notes: 'Preventive application',
    photos: []
  },
  {
    id: 'A003',
    batchId: 'B002',
    type: 'Irrigation',
    date: '2024-11-15',
    productName: 'Drip Irrigation',
    quantity: 1000,
    unit: 'liters',
    applicationMethod: 'Drip system',
    notes: 'Regular watering schedule',
    photos: []
  }
];

export const mockHarvests: Harvest[] = [
  {
    id: 'H001',
    batchId: 'B002',
    harvestDate: '2025-11-20',
    weight: 2500,
    count: 1250,
    boxes: 50,
    qualityGrades: {
      gradeA: 800,
      gradeB: 350,
      gradeC: 100
    },
    destination: 'Kuala Lumpur Central Market',
    buyer: 'Fresh Fruits Trading Sdn Bhd',
    harvestTeam: 'Team A - 5 workers',
    photos: [],
    notes: 'Excellent quality harvest'
  }
];
