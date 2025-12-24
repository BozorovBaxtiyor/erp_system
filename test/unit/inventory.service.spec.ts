import { Test, TestingModule } from '@nestjs/testing';
import { StockDecreaseDto } from '../../src/modules/inventory/dto/stock-decrease.dto';
import { StockIncreaseDto } from '../../src/modules/inventory/dto/stock-increase.dto';
import { InventoryService } from '../../src/modules/inventory/inventory.service';

describe('InventoryService', () => {
  let service: InventoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InventoryService],
    }).compile();

    service = module.get<InventoryService>(InventoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should increase stock', () => {
    const stockIncreaseDto: StockIncreaseDto = {
      productId: 'product-1',
      quantity: 100,
      warehouseId: 'warehouse-1',
    };

    service.increaseStock(stockIncreaseDto);
    const inventory = service.getInventory('product-1');

    expect(inventory).toHaveLength(1);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(inventory[0].quantity).toBe(100);
  });

  it('should decrease stock', () => {
    // First increase stock
    const stockIncreaseDto: StockIncreaseDto = {
      productId: 'product-2',
      quantity: 100,
    };
    service.increaseStock(stockIncreaseDto);

    // Then decrease stock
    const stockDecreaseDto: StockDecreaseDto = {
      productId: 'product-2',
      quantity: 30,
    };

    const result = service.decreaseStock(stockDecreaseDto);
    expect(result).toBe(true);

    const inventory = service.getInventory('product-2');
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    expect(inventory[0].quantity).toBe(70);
  });

  it('should not decrease stock if insufficient quantity', () => {
    const stockDecreaseDto: StockDecreaseDto = {
      productId: 'product-3',
      quantity: 50,
    };

    const result = service.decreaseStock(stockDecreaseDto);
    expect(result).toBe(false);
  });
});
