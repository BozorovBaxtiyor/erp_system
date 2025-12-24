import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type InventoryDocument = HydratedDocument<Inventory>;

@Schema({ timestamps: true })
export class Inventory {
  @Prop({ required: true })
  productId: string;

  @Prop({ required: true })
  productSku: string;

  @Prop()
  warehouseId?: string;

  @Prop({ required: true, min: 0, default: 0 })
  quantity: number;

  @Prop({ default: 0, min: 0 })
  reservedQuantity: number;

  @Prop({ default: 0, min: 0 })
  availableQuantity: number;

  @Prop()
  lastMovementDate?: Date;

  @Prop()
  averageCost?: number;

  @Prop()
  currency?: string;

  createdAt: Date;
  updatedAt: Date;
}

export const InventorySchema = SchemaFactory.createForClass(Inventory);

export type StockMovementDocument = HydratedDocument<StockMovement>;

@Schema({ timestamps: true })
export class StockMovement {
  @Prop({ required: true })
  productId: string;

  @Prop({ required: true })
  productSku: string;

  @Prop()
  warehouseId?: string;

  @Prop({ required: true, enum: ['IN', 'OUT', 'ADJUSTMENT', 'TRANSFER'] })
  movementType: string;

  @Prop({ required: true })
  quantity: number;

  @Prop({ required: true })
  unitCost?: number;

  @Prop()
  currency?: string;

  @Prop()
  referenceDocumentType?: string;

  @Prop()
  referenceDocumentId?: string;

  @Prop()
  notes?: string;

  @Prop()
  createdBy?: string;

  createdAt: Date;
  updatedAt: Date;
}

export const StockMovementSchema = SchemaFactory.createForClass(StockMovement);
