
export interface UserProfile {
  id: string;
  businessName: string;
  ownerName: string;
  whatsapp: string;
  email: string;
  isSubscribed: boolean;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  email?: string;
  userId: string;
  createdAt: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  date: string; // ISO String
  time: string; // HH:mm
  note: string;
  userId: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export type View = 'landing' | 'login' | 'register' | 'subscribe' | 'dashboard' | 'appointments' | 'clients';
