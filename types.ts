
export interface SalesData {
  month: string;
  revenue: number;
  orders: number;
  customers: number;
  enterprise: number;
  cloud: number;
  hardware: number;
  consulting: number;
}

export interface RegionalSales {
  region: string;
  revenue: number;
  growth: number;
}

export interface CategorySales {
  name: string;
  value: number;
}

export interface ProductPerformance {
  id: string;
  name: string;
  category: string;
  revenue: number;
  growth: number;
  status: 'trending' | 'stable' | 'declining';
}

export interface BusinessActivity {
  id: string;
  timestamp: Date;
  type: 'sale' | 'new_customer' | 'milestone';
  message: string;
  value?: number;
}

export interface DashboardMetrics {
  totalRevenue: number;
  momGrowth: number;
  yoyGrowth: number;
  avgOrderValue: number;
  totalOrders: number;
  activeCustomers: number;
  topRegion: string;
  underperformingCategory: string;
  activityLog: BusinessActivity[];
}
