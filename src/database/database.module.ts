import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ExpirationStockSchema } from './schemas/expiration-stock.schema';
import {
  InventorySchema,
  StockMovementSchema,
} from './schemas/inventory.schema';
import { LotSchema } from './schemas/lot.schema';
import { ProductSchema } from './schemas/product.schema';
import { PurchaseReceiptSchema } from './schemas/purchase-receipt.schema';
import { SaleSchema } from './schemas/sales.schema';
import { SerialNumberSchema } from './schemas/serial-number.schema';
import { DatabaseSeeder } from './seed/database.seeder';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Product', schema: ProductSchema },
      { name: 'PurchaseReceipt', schema: PurchaseReceiptSchema },
      { name: 'Sale', schema: SaleSchema },
      { name: 'Inventory', schema: InventorySchema },
      { name: 'StockMovement', schema: StockMovementSchema },
      { name: 'SerialNumber', schema: SerialNumberSchema },
      { name: 'Lot', schema: LotSchema },
      { name: 'ExpirationStock', schema: ExpirationStockSchema },
    ]),
  ],
  providers: [DatabaseSeeder],
  exports: [MongooseModule, DatabaseSeeder],
})
export class DatabaseModule {}
