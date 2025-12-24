import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ExpirationStockDocument = HydratedDocument<ExpirationStock>;

@Schema({ timestamps: true })
export class ExpirationStock {
  @Prop({ required: true })
  productId: string;

  @Prop({ required: true })
  productSku: string;

  @Prop()
  warehouseId?: string;

  @Prop()
  lotId?: string;

  @Prop()
  lotCode?: string;

  @Prop({ required: true, min: 0 })
  quantity: number;

  @Prop({ required: true })
  expirationDate: Date;

  @Prop()
  daysToExpiration?: number;

  @Prop({
    enum: ['FRESH', 'NEAR_EXPIRY', 'EXPIRED'],
    default: 'FRESH',
  })
  status: string;

  @Prop()
  purchaseReceiptId?: string;

  @Prop()
  unitCost?: number;

  @Prop()
  currency?: string;

  @Prop()
  notes?: string;

  createdAt: Date;
  updatedAt: Date;
}

export const ExpirationStockSchema =
  SchemaFactory.createForClass(ExpirationStock);
