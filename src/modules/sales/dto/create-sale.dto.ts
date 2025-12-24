import { DocumentStatus } from '../../../common/constants';

export class CreateSaleDto {
  customerId?: string;
  customerName?: string;
  saleDate: Date;
  status?: DocumentStatus;
  totalAmount: number;
  lines: SaleLineDto[];
  notes?: string;
}

export class SaleLineDto {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  serialNumbers?: string[];
  lotNumber?: string;
}
