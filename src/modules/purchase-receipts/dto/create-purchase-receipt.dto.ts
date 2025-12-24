import { DocumentStatus } from '../../../common/constants';

export class CreatePurchaseReceiptDto {
  supplierId: string;
  supplierName: string;
  receiptDate: Date;
  status?: DocumentStatus;
  totalAmount: number;
  lines: PurchaseReceiptLineDto[];
  notes?: string;
}

export class PurchaseReceiptLineDto {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  serialNumbers?: string[];
  lotNumber?: string;
  expirationDate?: Date;
}
