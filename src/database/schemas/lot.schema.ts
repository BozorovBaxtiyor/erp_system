import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type LotDocument = HydratedDocument<Lot>;

@Schema({ timestamps: true })
export class Lot {
  @Prop({ required: true })
  lotCode: string;

  @Prop({ required: true })
  productId: string;

  @Prop({ required: true })
  productSku: string;

  @Prop()
  warehouseId?: string;

  @Prop({ required: true, min: 0 })
  originalQuantity: number;

  @Prop({ required: true, min: 0 })
  remainingQuantity: number;

  @Prop()
  expirationDate?: Date;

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

export const LotSchema = SchemaFactory.createForClass(Lot);
