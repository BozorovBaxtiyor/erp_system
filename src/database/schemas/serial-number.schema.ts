import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SerialNumberDocument = HydratedDocument<SerialNumber>;

@Schema({ timestamps: true })
export class SerialNumber {
  @Prop({ required: true })
  serialNumber: string;

  @Prop({ required: true })
  productId: string;

  @Prop({ required: true })
  productSku: string;

  @Prop()
  warehouseId?: string;

  @Prop({
    required: true,
    enum: ['AVAILABLE', 'SOLD', 'RESERVED', 'DAMAGED'],
    default: 'AVAILABLE',
  })
  status: string;

  @Prop()
  purchaseReceiptId?: string;

  @Prop()
  saleId?: string;

  @Prop()
  lotCode?: string;

  @Prop()
  expirationDate?: Date;

  @Prop()
  notes?: string;

  createdAt: Date;
  updatedAt: Date;
}

export const SerialNumberSchema = SchemaFactory.createForClass(SerialNumber);

// Create compound index for uniqueness
SerialNumberSchema.index({ serialNumber: 1, productId: 1 }, { unique: true });
