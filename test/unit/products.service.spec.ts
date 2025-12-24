import { Test, TestingModule } from '@nestjs/testing';
import { TrackingType } from '../../src/common/constants';
import { CreateProductDto } from '../../src/modules/products/dto';
import { ProductsService } from '../../src/modules/products/products.service';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a product', () => {
    const createProductDto: CreateProductDto = {
      name: 'Test Product',
      code: 'TEST001',
      category: 'Electronics',
      unitOfMeasure: 'piece',
      trackingType: TrackingType.NONE,
      minQuantity: 10,
      maxQuantity: 100,
      isActive: true,
    };

    const result = service.create(createProductDto);

    expect(result).toBeDefined();
    expect(result.name).toBe(createProductDto.name);
    expect(result.code).toBe(createProductDto.code);
    expect(result._id).toBeDefined();
  });

  it('should find all products', () => {
    const products = service.findAll();
    expect(Array.isArray(products)).toBe(true);
  });

  it('should find one product by id', () => {
    // First create a product
    const createProductDto: CreateProductDto = {
      name: 'Test Product 2',
      code: 'TEST002',
      category: 'Electronics',
      unitOfMeasure: 'piece',
      trackingType: TrackingType.NONE,
      minQuantity: 5,
    };

    const created = service.create(createProductDto);
    const found = service.findOne(created._id);

    expect(found).toBeDefined();
    expect(found.name).toBe(createProductDto.name);
  });
});
