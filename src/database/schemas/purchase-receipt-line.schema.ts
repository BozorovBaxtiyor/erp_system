import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PurchaseReceiptLineDocument = HydratedDocument<PurchaseReceiptLine>;

@Schema({ timestamps: true })
export class PurchaseReceiptLine {
  @Prop({ required: true })
  productId: string;

  @Prop({ required: true })
  productName: string;

  @Prop({ required: true })
  productSku: string;

  @Prop({ required: true, min: 0 })
  quantity: number;

  @Prop({ required: true, min: 0 })
  unitPrice: number;

  @Prop({ required: true, min: 0 })
  totalPrice: number;

  @Prop()
  currency?: string;

  // Tracking specific fields
  @Prop([String])
  serialNumbers?: string[];

  @Prop()
  lotCode?: string;

  @Prop()
  expirationDate?: Date;

  @Prop()
  notes?: string;

  createdAt: Date;
  updatedAt: Date;
}

export const PurchaseReceiptLineSchema =
  SchemaFactory.createForClass(PurchaseReceiptLine);
