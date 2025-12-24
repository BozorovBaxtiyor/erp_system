import { Product } from '../../../database/schemas/product.schema';
import { TrackingType } from '../../../common/constants';

export class ProductEntity implements Product {
  _id?: string;
  name: string;
  sku: string;
  barcode?: string;
  category?: string;
  unitOfMeasure: string;
  trackingType: TrackingType;
  minStockLevel: number;
  defaultPurchasePrice?: number;
  defaultSalePrice?: number;
  isActive: boolean;
  isVariantParent: boolean;
  parentProductId?: string;
  variantAttributes?: string[];
  variantValues?: Record<string, string>;
  description?: string;
  notes?: string;
  createdBy?: string;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}
