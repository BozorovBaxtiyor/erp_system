import { Test, TestingModule } from '@nestjs/testing';
import { PurchaseReceiptsService } from '../../src/modules/purchase-receipts/purchase-receipts.service';
import { CreatePurchaseReceiptDto } from '../../src/modules/purchase-receipts/dto';
import { DocumentStatus } from '../../src/common/constants';

describe('PurchaseReceiptsService', () => {
  let service: PurchaseReceiptsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PurchaseReceiptsService],
    }).compile();

    service = module.get<PurchaseReceiptsService>(PurchaseReceiptsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a purchase receipt', () => {
    const createDto: CreatePurchaseReceiptDto = {
      supplierId: 'supplier-1',
      supplierName: 'Test Supplier',
      receiptDate: new Date(),
      totalAmount: 1000,
      lines: [
        {
          productId: 'product-1',
          productName: 'Test Product',
          quantity: 10,
          unitPrice: 100,
          totalPrice: 1000,
        },
      ],
    };

    const result = service.create(createDto);

    expect(result).toBeDefined();
    expect(result.supplierName).toBe(createDto.supplierName);
    expect(result.status).toBe(DocumentStatus.DRAFT);
    expect(result.documentNumber).toMatch(/^PR-/);
  });

  it('should find all purchase receipts', () => {
    const receipts = service.findAll();
    expect(Array.isArray(receipts)).toBe(true);
  });
});
