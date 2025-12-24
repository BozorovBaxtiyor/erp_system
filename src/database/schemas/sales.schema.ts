import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { DocumentStatus } from '../../common/constants';
import { SaleLine, SaleLineSchema } from './sale-line.schema';

export type SaleDocument = HydratedDocument<Sale>;

@Schema({ timestamps: true })
export class Sale {
  @Prop({ required: true, unique: true })
  documentNumber: string;

  @Prop()
  customerId?: string;

  @Prop()
  customerName?: string;

  @Prop()
  warehouseId?: string;

  @Prop()
  warehouseName?: string;

  @Prop({ required: true })
  saleDate: Date;

  @Prop({ required: true, enum: DocumentStatus, default: DocumentStatus.DRAFT })
  status: DocumentStatus;

  @Prop({ required: true, min: 0 })
  totalAmount: number;

  @Prop()
  currency?: string;

  @Prop()
  paymentType?: string;

  @Prop({ type: [SaleLineSchema], default: [] })
  lines: SaleLine[];

  @Prop()
  notes?: string;

  // Audit fields
  @Prop()
  createdBy?: string;

  @Prop()
  updatedBy?: string;

  @Prop()
  confirmedAt?: Date;

  @Prop()
  confirmedBy?: string;

  @Prop()
  cancelledAt?: Date;

  @Prop()
  cancelledBy?: string;

  @Prop()
  cancellationReason?: string;

  createdAt: Date;
  updatedAt: Date;
}

export const SaleSchema = SchemaFactory.createForClass(Sale);
