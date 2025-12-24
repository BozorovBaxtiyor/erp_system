import { Test, TestingModule } from '@nestjs/testing';
import { SalesService } from '../../src/modules/sales/sales.service';
import { CreateSaleDto } from '../../src/modules/sales/dto';
import { DocumentStatus } from '../../src/common/constants';

describe('SalesService', () => {
  let service: SalesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SalesService],
    }).compile();

    service = module.get<SalesService>(SalesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a sale', () => {
    const createDto: CreateSaleDto = {
      customerId: 'customer-1',
      customerName: 'Test Customer',
      saleDate: new Date(),
      totalAmount: 500,
      lines: [
        {
          productId: 'product-1',
          productName: 'Test Product',
          quantity: 5,
          unitPrice: 100,
          totalPrice: 500,
        },
      ],
    };

    const result = service.create(createDto);

    expect(result).toBeDefined();
    expect(result.customerName).toBe(createDto.customerName);
    expect(result.status).toBe(DocumentStatus.DRAFT);
    expect(result.documentNumber).toMatch(/^SL-/);
  });

  it('should find all sales', () => {
    const sales = service.findAll();
    expect(Array.isArray(sales)).toBe(true);
  });
});
