import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { TrackingType } from '../../common/constants';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, trim: true })
  sku: string;

  @Prop({ trim: true })
  barcode?: string;

  @Prop({ trim: true })
  category?: string;

  @Prop({ required: true, trim: true })
  unitOfMeasure: string;

  @Prop({ required: true, enum: TrackingType })
  trackingType: TrackingType;

  @Prop({ default: 0 })
  minStockLevel: number;

  @Prop()
  defaultPurchasePrice?: number;

  @Prop()
  defaultSalePrice?: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: false })
  isVariantParent: boolean;

  @Prop({ type: String, ref: 'Product' })
  parentProductId?: string;

  @Prop([String])
  variantAttributes?: string[];

  @Prop({ type: Object })
  variantValues?: Record<string, string>;

  @Prop()
  description?: string;

  @Prop({ trim: true })
  notes?: string;

  @Prop()
  createdBy?: string;

  @Prop()
  updatedBy?: string;

  createdAt: Date;
  updatedAt: Date;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
