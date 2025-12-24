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
