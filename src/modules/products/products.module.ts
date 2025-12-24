import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ProductSchema } from '../../database/schemas/product.schema';
import { PurchaseReceiptSchema } from '../../database/schemas/purchase-receipt.schema';
import { SaleSchema } from '../../database/schemas/sales.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Product', schema: ProductSchema },
      { name: 'PurchaseReceipt', schema: PurchaseReceiptSchema },
      { name: 'Sale', schema: SaleSchema },
    ]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
