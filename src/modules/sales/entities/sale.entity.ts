import { Sale } from '../../../database/schemas/sales.schema';

export class SaleEntity implements Sale {
  _id?: string;
  documentNumber: string;
  customerId?: string;
  customerName?: string;
  saleDate: Date;
  status: any;
  totalAmount: number;
  lines: any[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
  updatedBy?: string;
}
