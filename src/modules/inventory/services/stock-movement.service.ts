import { Injectable } from '@nestjs/common';
import { StockOperation } from '../interfaces/stock-operation.interface';

@Injectable()
export class StockMovementService {
  private movements: any[] = [];

  recordMovement(operation: StockOperation): void {
    const movement = {
      _id: Date.now().toString(),
      ...operation,
      createdAt: new Date(),
    };

    this.movements.push(movement);
  }

  getMovements(productId?: string): any[] {
    if (productId) {
      return this.movements.filter(
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        (movement) => movement.productId === productId,
      );
    }
    return this.movements;
  }
}
