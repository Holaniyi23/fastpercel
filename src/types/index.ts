export interface ApiSuccess<T> {
  ok: true;
  data: T;
}

export interface ApiError {
  ok: false;
  error: string;
  fields?: Record<string, string>;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface QuoteRequest {
  pickupZip: string;
  deliveryZip: string;
  weight: number;
  length: number;
  width: number;
  height: number;
  speed: string;
  packages: number;
  addons: string[];
  email: string;
  website: string; // honeypot
}

export interface QuoteResult {
  referenceId: string;
  estimate: number;
}

export interface ContactRequest {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
  website: string; // honeypot
}

export type TrackingStatus =
  | 'Label created'
  | 'Picked up'
  | 'In transit'
  | 'At local facility'
  | 'Out for delivery'
  | 'Delivered'
  | 'Delivery exception';

export interface TrackingEvent {
  status: TrackingStatus;
  location: string;
  timestamp: string;
  detail?: string;
}

export interface TrackingResult {
  trackingNumber: string;
  status: TrackingStatus;
  estimatedDelivery: string | null;
  events: TrackingEvent[];
}

export type ApplicationStatus =
  | 'New'
  | 'Reviewing'
  | 'Interview'
  | 'Offer'
  | 'Rejected';

export interface ApplicationRecord {
  referenceId: string;
  positionSlug: string;
  positionTitle: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  authorized: boolean;
  workArrangement: string;
  experience: string;
  resumeFilename: string | null;
  coverLetter: string | null;
  portfolioUrl: string | null;
  availability: string | null;
  source: string | null;
  roleQuestion: string | null;
  status: ApplicationStatus;
  createdAt: string;
}