import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { DocumentStatus } from '../../common/constants';
import {
  PurchaseReceiptLine,
  PurchaseReceiptLineSchema,
} from './purchase-receipt-line.schema';

export type PurchaseReceiptDocument = HydratedDocument<PurchaseReceipt>;

@Schema({ timestamps: true })
export class PurchaseReceipt {
  @Prop({ required: true, unique: true })
  documentNumber: string;

  @Prop({ required: true })
  supplierId: string;

  @Prop({ required: true })
  supplierName: string;

  @Prop()
  warehouseId?: string;

  @Prop()
  warehouseName?: string;

  @Prop({ required: true })
  receiptDate: Date;

  @Prop({ required: true, enum: DocumentStatus, default: DocumentStatus.DRAFT })
  status: DocumentStatus;

  @Prop({ required: true, min: 0 })
  totalAmount: number;

  @Prop()
  currency?: string;

  @Prop()
  invoiceNumber?: string;

  @Prop({ type: [PurchaseReceiptLineSchema], default: [] })
  lines: PurchaseReceiptLine[];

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

export const PurchaseReceiptSchema =
  SchemaFactory.createForClass(PurchaseReceipt);
