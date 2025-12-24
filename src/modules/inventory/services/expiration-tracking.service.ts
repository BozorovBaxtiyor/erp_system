import { Injectable } from '@nestjs/common';

@Injectable()
export class ExpirationTrackingService {
  private expirationStock: any[] = [];

  addExpirationStock(
    productId: string,
    lotId: string,
    quantity: number,
    expirationDate: Date,
  ): void {
    const daysToExpiration = this.calculateDaysToExpiration(expirationDate);
    const status = this.getExpirationStatus(daysToExpiration);

    this.expirationStock.push({
      _id: Date.now().toString() + Math.random(),
      productId,
      lotId,
      quantity,
      expirationDate,
      daysToExpiration,
      status,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  private calculateDaysToExpiration(expirationDate: Date): number {
    const now = new Date();
    const timeDiff = expirationDate.getTime() - now.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  }

  private getExpirationStatus(daysToExpiration: number): string {
    if (daysToExpiration < 0) return 'EXPIRED';
    if (daysToExpiration <= 30) return 'NEAR_EXPIRY';
    return 'FRESH';
  }

  getNearExpiryItems(): any[] {
    return this.expirationStock.filter(
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      (item) => item.status === 'NEAR_EXPIRY' || item.status === 'EXPIRED',
    );
  }
}
