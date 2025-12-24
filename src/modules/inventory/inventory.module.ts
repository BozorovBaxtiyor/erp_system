import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ExpirationStockSchema } from '../../database/schemas/expiration-stock.schema';
import {
  InventorySchema,
  StockMovementSchema,
} from '../../database/schemas/inventory.schema';
import { LotSchema } from '../../database/schemas/lot.schema';
import { SerialNumberSchema } from '../../database/schemas/serial-number.schema';
import { InventoryService } from './inventory.service';
import { ExpirationTrackingService } from './services/expiration-tracking.service';
import { LotTrackingService } from './services/lot-tracking.service';
import { SerialTrackingService } from './services/serial-tracking.service';
import { StockMovementService } from './services/stock-movement.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Inventory', schema: InventorySchema },
      { name: 'StockMovement', schema: StockMovementSchema },
      { name: 'SerialNumber', schema: SerialNumberSchema },
      { name: 'Lot', schema: LotSchema },
      { name: 'ExpirationStock', schema: ExpirationStockSchema },
    ]),
  ],
  providers: [
    InventoryService,
    StockMovementService,
    SerialTrackingService,
    LotTrackingService,
    ExpirationTrackingService,
  ],
  exports: [
    InventoryService,
    StockMovementService,
    SerialTrackingService,
    LotTrackingService,
    ExpirationTrackingService,
  ],
})
export class InventoryModule {}
