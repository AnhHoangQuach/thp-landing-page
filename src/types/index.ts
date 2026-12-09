import type { AppLocale } from "@/i18n/routing";

export type { AppLocale };

/** Text stored in static data files, one value per supported locale. */
export type LocalizedText = Record<AppLocale, string>;

export type BookingType = "HOTEL" | "MOTORBIKE" | "BANA_HILLS" | "COMBO";

export interface ImageAsset {
  src: string;
  alt: LocalizedText;
}

export interface Room {
  id: string;
  name: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  size: number; // m²
  bed: LocalizedText;
  maxGuests: number;
  view: LocalizedText;
  amenities: LocalizedText[];
  pricePerNight: number; // VND, reference only
  images: ImageAsset[];
}

export type VehicleCategory = "manual" | "scooter" | "clutch" | "electric";

export interface Motorbike {
  id: string;
  model: string;
  category: VehicleCategory;
  transmission: LocalizedText;
  engine: string;
  pricePerDay: number;
  description: LocalizedText;
  conditions: LocalizedText[];
  image: ImageAsset;
}

export interface TicketPackage {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  image: ImageAsset;
  includes: LocalizedText[];
  conditions: LocalizedText[];
  adultPrice: number;
  childPrice: number;
}

export interface ComboPackage {
  id: string;
  name: LocalizedText;
  duration: LocalizedText;
  nights: number;
  image: ImageAsset;
  includes: LocalizedText[];
  itinerary: LocalizedText[];
  pricePerGuest: number;
  badge?: LocalizedText;
}

export interface Destination {
  id: string;
  name: LocalizedText;
  kicker: LocalizedText;
  description: LocalizedText;
  distance: LocalizedText;
  image: ImageAsset;
}

export interface Review {
  id: string;
  name: string;
  origin?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  content: string;
  date: string;
  source: string; // e.g. "Google Maps", "Booking.com" — where the review was verified
  photo?: string;
}
