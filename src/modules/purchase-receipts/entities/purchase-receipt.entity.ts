import { PurchaseReceipt } from '../../../database/schemas/purchase-receipt.schema';

export class PurchaseReceiptEntity implements PurchaseReceipt {
  _id?: string;
  documentNumber: string;
  supplierId: string;
  supplierName: string;
  receiptDate: Date;
  status: any;
  totalAmount: number;
  lines: any[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  updatedBy?: string;
}
