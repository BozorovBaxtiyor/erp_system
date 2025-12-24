import { Injectable } from '@nestjs/common';
import { CreatePurchaseReceiptDto, UpdatePurchaseReceiptDto } from './dto';
import { PurchaseReceiptEntity } from './entities/purchase-receipt.entity';
import { DocumentStatus } from '../../common/constants';

@Injectable()
export class PurchaseReceiptsService {
  private purchaseReceipts: PurchaseReceiptEntity[] = [];

  create(createDto: CreatePurchaseReceiptDto): PurchaseReceiptEntity {
    const receipt: PurchaseReceiptEntity = {
      ...createDto,
      _id: Date.now().toString(),
      documentNumber: this.generateDocumentNumber(),
      status: createDto.status || DocumentStatus.DRAFT,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.purchaseReceipts.push(receipt);
    return receipt;
  }

  findAll(): PurchaseReceiptEntity[] {
    return this.purchaseReceipts;
  }

  findOne(id: string): PurchaseReceiptEntity | null {
    return this.purchaseReceipts.find((receipt) => receipt._id === id) || null;
  }

  update(
    id: string,
    updateDto: UpdatePurchaseReceiptDto,
  ): PurchaseReceiptEntity | null {
    const index = this.purchaseReceipts.findIndex(
      (receipt) => receipt._id === id,
    );
    if (index === -1) return null;

    this.purchaseReceipts[index] = {
      ...this.purchaseReceipts[index],
      ...updateDto,
      updatedAt: new Date(),
    };

    return this.purchaseReceipts[index];
  }

  remove(id: string): boolean {
    const index = this.purchaseReceipts.findIndex(
      (receipt) => receipt._id === id,
    );
    if (index === -1) return false;

    this.purchaseReceipts.splice(index, 1);
    return true;
  }

  private generateDocumentNumber(): string {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const sequence = this.purchaseReceipts.length + 1;
    return `PR-${date}-${sequence.toString().padStart(4, '0')}`;
  }
}
