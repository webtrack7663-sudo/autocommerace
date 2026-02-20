export interface Vehicle {
  id: number;
  year: number;
  make: string;
  model: string;
  trim?: string;
  vin: string;
  stock_number: string;
  price: number;
  mileage?: number;
  condition: 'new' | 'used' | 'certified';
  body_type?: string;
  color?: string;
  interior_color?: string;
  transmission?: string;
  engine?: string;
  fuel_type?: string;
  drivetrain?: string;
  mpg_city?: number;
  mpg_highway?: number;
  description?: string;
  features?: string;
  image_urls?: string;
  is_featured: boolean;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  is_active: boolean;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
}

export interface Inquiry {
  id: number;
  user_id: number;
  vehicle_id: number;
  message?: string;
  phone?: string;
  email?: string;
  status: 'pending' | 'responded' | 'closed';
  created_at: string;
  updated_at: string;
}

export interface Favorite {
  id: number;
  user_id: number;
  vehicle_id: number;
  created_at: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
}
