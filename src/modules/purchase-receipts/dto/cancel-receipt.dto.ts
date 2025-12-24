export class CancelReceiptDto {
  receiptId: string;
  cancelReason: string;
  cancelDate?: Date;
}
