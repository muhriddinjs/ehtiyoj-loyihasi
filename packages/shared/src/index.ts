// ─── Place ───────────────────────────────────────────────────────────────────
export type PlaceType = "toilet" | "mosque";
export type PlaceStatus = "pending" | "approved" | "rejected";

export interface Place {
  id: number;
  type: PlaceType;
  name: string;
  lat: number;
  lon: number;
  address?: string;
  phone?: string;
  openingHours?: string;
  website?: string;
  status: PlaceStatus;
  rating?: number;
  ratingCount?: number;
  createdAt: string;
}

// ─── Suggestion ──────────────────────────────────────────────────────────────
export interface Suggestion {
  id: number;
  type: PlaceType;
  name: string;
  note?: string;
  lat?: number;
  lon?: number;
  status: PlaceStatus;
  createdAt: string;
}

// ─── Rating ──────────────────────────────────────────────────────────────────
export interface Rating {
  id: number;
  placeId: number;
  userId?: number;
  score: number; // 1-5
  createdAt: string;
}

// ─── Comment ─────────────────────────────────────────────────────────────────
export interface Comment {
  id: number;
  placeId: number;
  userId?: number;
  text: string;
  createdAt: string;
}

// ─── User ────────────────────────────────────────────────────────────────────
export interface User {
  id: number;
  telegramId?: number;
  firstName: string;
  lastName?: string;
  username?: string;
  createdAt: string;
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
