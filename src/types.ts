export interface ServiceItem {
  id: string;
  title: string;
  category: 'pilates' | 'fisioterapia' | 'estetica' | 'reabilitacao' | 'saude_mulher';
  badge: string;
  description: string;
  longDescription: string;
  benefits: string[];
  indications: string[];
  iconName: string;
}

export interface NeighborhoodCoverage {
  name: string;
  zipCode: string;
  distanceFromStudio: string;
  walkingTime: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  date: string;
  neighborhood: string;
  service: string;
  comment: string;
  avatarUrl?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
  keywords: string[];
}

export interface LeadFormData {
  name: string;
  phone: string;
  service: string;
  neighborhood: string;
  preferredTime: string;
  notes?: string;
}

export interface ClinicInfo {
  name: string;
  professionalName: string;
  crefito: string;
  phone: string;
  formattedPhone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  email: string;
  address: {
    street: string;
    number: string;
    room: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    formatted: string;
    googleMapsUrl: string;
    wazeUrl: string;
  };
  openingDate: string;
  workingHours: {
    weekdays: string;
    friday: string;
    weekend: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    googleSite: string;
  };
  categories: {
    primary: string;
    secondary: string[];
  };
  coverageAreas: NeighborhoodCoverage[];
}
