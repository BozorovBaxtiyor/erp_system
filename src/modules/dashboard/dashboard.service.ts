import { Injectable } from '@nestjs/common';
import { DashboardMetrics } from './interfaces/dashboard-metrics.interface';

@Injectable()
export class DashboardService {
  getDashboardMetrics(): DashboardMetrics {
    // Bu yerda real ma'lumotlarni olish kerak
    // Hozircha mock ma'lumotlar qaytaramiz
    return {
      sales: {
        today: 15,
        thisWeek: 87,
        thisMonth: 342,
        thisYear: 4123,
      },
      revenue: {
        today: 25000,
        thisWeek: 175000,
        thisMonth: 850000,
        thisYear: 10250000,
      },
      inventory: {
        totalProducts: 1250,
        lowStock: 23,
        outOfStock: 5,
        totalValue: 2750000,
      },
      orders: {
        pending: 8,
        confirmed: 127,
        cancelled: 12,
      },
    };
  }

  getSalesChart(period: 'week' | 'month' | 'year'): any[] {
    // Mock ma'lumotlar
    const data: any[] = [];
    const daysCount = period === 'week' ? 7 : period === 'month' ? 30 : 365;
    
    for (let i = 0; i < daysCount; i++) {
      data.push({
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000)
          .toISOString()
          .split('T')[0],
        sales: Math.floor(Math.random() * 50) + 10,
        revenue: Math.floor(Math.random() * 100000) + 20000,
      });
    }

    return data.reverse();
  }

  getTopProducts(limit: number = 10): any[] {
    // Mock ma'lumotlar
    const products = [
      { productName: 'Laptop Dell', totalSold: 45, revenue: 2250000 },
      { productName: 'iPhone 15', totalSold: 38, revenue: 1900000 },
      { productName: 'Samsung Galaxy', totalSold: 32, revenue: 1600000 },
      { productName: 'MacBook Pro', totalSold: 25, revenue: 3750000 },
      { productName: 'iPad Air', totalSold: 22, revenue: 1320000 },
    ];

    return products.slice(0, limit);
  }
}
