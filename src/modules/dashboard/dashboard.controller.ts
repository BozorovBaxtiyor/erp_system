import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('metrics')
  getDashboardMetrics() {
    return this.dashboardService.getDashboardMetrics();
  }

  @Get('sales-chart')
  getSalesChart(@Query('period') period: 'week' | 'month' | 'year' = 'month') {
    return this.dashboardService.getSalesChart(period);
  }

  @Get('top-products')
  getTopProducts(@Query('limit') limit: string = '10') {
    return this.dashboardService.getTopProducts(parseInt(limit, 10));
  }
}
