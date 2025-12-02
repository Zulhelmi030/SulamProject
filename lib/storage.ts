import { Farmer, Batch, Activity, Harvest, QRCode, User } from '../types';
import { mockFarmers, mockBatches, mockActivities, mockHarvests } from './mockData';

// Initialize localStorage with mock data if empty
export const initializeStorage = () => {
  try {
    if (!localStorage.getItem('farmers')) {
      localStorage.setItem('farmers', JSON.stringify(mockFarmers));
    }
    
    if (!localStorage.getItem('batches')) {
      localStorage.setItem('batches', JSON.stringify(mockBatches));
    }
    
    if (!localStorage.getItem('activities')) {
      localStorage.setItem('activities', JSON.stringify(mockActivities));
    }
    
    if (!localStorage.getItem('harvests')) {
      localStorage.setItem('harvests', JSON.stringify(mockHarvests));
    }
    
    if (!localStorage.getItem('qrcodes')) {
      localStorage.setItem('qrcodes', JSON.stringify([]));
    }
  } catch (error) {
    console.error('Error initializing storage:', error);
  }
};

// Farmer operations
export const getFarmers = (): Farmer[] => {
  try {
    const data = localStorage.getItem('farmers');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting farmers:', error);
    return [];
  }
};

export const getFarmer = (id: string): Farmer | undefined => {
  const farmers = getFarmers();
  return farmers.find(f => f.id === id);
};

export const addFarmer = (farmer: Farmer): void => {
  try {
    const farmers = getFarmers();
    farmers.push(farmer);
    localStorage.setItem('farmers', JSON.stringify(farmers));
  } catch (error) {
    console.error('Error adding farmer:', error);
  }
};

export const updateFarmer = (id: string, updates: Partial<Farmer>): void => {
  try {
    const farmers = getFarmers();
    const index = farmers.findIndex(f => f.id === id);
    if (index !== -1) {
      farmers[index] = { ...farmers[index], ...updates };
      localStorage.setItem('farmers', JSON.stringify(farmers));
    }
  } catch (error) {
    console.error('Error updating farmer:', error);
  }
};

// Batch operations
export const getBatches = (farmerId?: string): Batch[] => {
  try {
    const data = localStorage.getItem('batches');
    const batches = data ? JSON.parse(data) : [];
    return farmerId ? batches.filter((b: Batch) => b.farmerId === farmerId) : batches;
  } catch (error) {
    console.error('Error getting batches:', error);
    return [];
  }
};

export const getBatch = (id: string): Batch | undefined => {
  const batches = getBatches();
  return batches.find(b => b.id === id);
};

export const addBatch = (batch: Batch): void => {
  try {
    const batches = getBatches();
    batches.push(batch);
    localStorage.setItem('batches', JSON.stringify(batches));
  } catch (error) {
    console.error('Error adding batch:', error);
  }
};

export const updateBatch = (id: string, updates: Partial<Batch>): void => {
  try {
    const batches = getBatches();
    const index = batches.findIndex(b => b.id === id);
    if (index !== -1) {
      batches[index] = { ...batches[index], ...updates };
      localStorage.setItem('batches', JSON.stringify(batches));
    }
  } catch (error) {
    console.error('Error updating batch:', error);
  }
};

export const deleteBatch = (id: string): void => {
  try {
    const batches = getBatches();
    const filtered = batches.filter(b => b.id !== id);
    localStorage.setItem('batches', JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting batch:', error);
  }
};

// Activity operations
export const getActivities = (batchId?: string): Activity[] => {
  try {
    const data = localStorage.getItem('activities');
    const activities = data ? JSON.parse(data) : [];
    return batchId ? activities.filter((a: Activity) => a.batchId === batchId) : activities;
  } catch (error) {
    console.error('Error getting activities:', error);
    return [];
  }
};

export const addActivity = (activity: Activity): void => {
  try {
    const activities = getActivities();
    activities.push(activity);
    localStorage.setItem('activities', JSON.stringify(activities));
  } catch (error) {
    console.error('Error adding activity:', error);
  }
};

// Harvest operations
export const getHarvests = (batchId?: string): Harvest[] => {
  try {
    const data = localStorage.getItem('harvests');
    const harvests = data ? JSON.parse(data) : [];
    return batchId ? harvests.filter((h: Harvest) => h.batchId === batchId) : harvests;
  } catch (error) {
    console.error('Error getting harvests:', error);
    return [];
  }
};

export const addHarvest = (harvest: Harvest): void => {
  try {
    const harvests = getHarvests();
    harvests.push(harvest);
    localStorage.setItem('harvests', JSON.stringify(harvests));
  } catch (error) {
    console.error('Error adding harvest:', error);
  }
};

// QR Code operations
export const getQRCodes = (): QRCode[] => {
  try {
    const data = localStorage.getItem('qrcodes');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting QR codes:', error);
    return [];
  }
};

export const addQRCode = (qrcode: QRCode): void => {
  try {
    const qrcodes = getQRCodes();
    qrcodes.push(qrcode);
    localStorage.setItem('qrcodes', JSON.stringify(qrcodes));
  } catch (error) {
    console.error('Error adding QR code:', error);
  }
};

// User operations
export const getCurrentUser = (): User | null => {
  try {
    const data = localStorage.getItem('currentUser');
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
};

export const setCurrentUser = (user: User | null): void => {
  try {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  } catch (error) {
    console.error('Error setting current user:', error);
  }
};

// Generate unique ID
export const generateId = (prefix: string): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `${prefix}${timestamp}${random}`;
};
