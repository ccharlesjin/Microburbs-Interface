// API响应类型定义
export interface PropertyAddress {
  sa1: string;
  sal: string;
  state: string;
  street: string;
}

export interface PropertyAttributes {
  bathrooms: number | null;
  bedrooms: number | null;
  building_size: string | null;
  description: string;
  garage_spaces: number | null;
  land_size: string;
}

export interface PropertyCoordinates {
  latitude: number;
  longitude: number;
}

export interface Property {
  address: PropertyAddress;
  area_level: string;
  area_name: string;
  attributes: PropertyAttributes;
  coordinates: PropertyCoordinates;
  gnaf_pid: string;
  listing_date: string;
  price: number;
  property_type: string;
}

export interface ApiResponse {
  results: Property[];
}

// 应用内部使用的类型
export interface PropertyFilters {
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  maxBedrooms?: number;
  propertyType?: string;
}

export interface DashboardState {
  properties: Property[];
  loading: boolean;
  error: string | null;
  filters: PropertyFilters;
}
