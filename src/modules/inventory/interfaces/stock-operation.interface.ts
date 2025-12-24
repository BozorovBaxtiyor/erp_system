export interface StockOperation {
  productId: string;
  warehouseId?: string;
  quantity: number;
  movementType: 'IN' | 'OUT' | 'ADJUSTMENT';
  referenceDocumentType?: string;
  referenceDocumentId?: string;
  serialNumbers?: string[];
  lotNumber?: string;
  expirationDate?: Date;
  notes?: string;
}
