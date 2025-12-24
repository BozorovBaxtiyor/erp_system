export class StockDecreaseDto {
  productId: string;
  quantity: number;
  warehouseId?: string;
  referenceDocumentType?: string;
  referenceDocumentId?: string;
  serialNumbers?: string[];
  lotNumber?: string;
  notes?: string;
}
