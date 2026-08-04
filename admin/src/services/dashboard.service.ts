import api from "./api";

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  totalCustomers: number;
  totalBlogs: number;
  totalEvents: number;
  totalCategories: number;
  totalReviews: number;
}

export interface RevenueItem {
  month: string;
  revenue: number;
}

export interface RecentOrder {
  _id: string;
  orderNumber: string;
  customerName: string;
  totalAmount: number;
  paymentStatus: string;
  orderStatus: string;
  createdAt: string;
}
export interface Activity {
  _id: string;
  type: string;
  title: string;
  description: string;
  createdAt: string;
}

export interface ProductOverview {
  _id: string;
  name: string;
  sku: string;
  image?: string;
  stock: number;
  sold: number;
}

export interface Customer {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  createdAt: string;
}

class DashboardService {
  async getStats(): Promise<DashboardStats> {
    const { data } = await api.get("/dashboard/stats");
    return data.data;
  }

  async getRevenue(): Promise<RevenueItem[]> {
    const { data } = await api.get("/dashboard/revenue");
    return data.data;
  }

  async getRecentOrders(): Promise<RecentOrder[]> {
    const { data } = await api.get("/dashboard/recent-orders");
    return data.data;
  }

  async getActivities(): Promise<Activity[]> {
    const { data } = await api.get("/dashboard/activities");
    return data.data;
  }

  async getInventoryOverview(): Promise<{
    topProducts: ProductOverview[];
    lowStock: ProductOverview[];
  }> {
    const { data } = await api.get("/dashboard/inventory");

    return data.data;
  }

  async getLatestCustomers(): Promise<Customer[]> {
    const { data } = await api.get("/dashboard/latest-customers");

    return data.data;
  }
}

export default new DashboardService();