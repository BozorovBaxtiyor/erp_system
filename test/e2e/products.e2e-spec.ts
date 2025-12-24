import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { TrackingType } from '../../src/common/constants';
import { ProductsModule } from '../../src/modules/products/products.module';

describe('ProductsController (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [ProductsModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/products (POST)', () => {
    const createProductDto = {
      name: 'Test Product E2E',
      code: 'TEST_E2E_001',
      category: 'Electronics',
      unitOfMeasure: 'piece',
      trackingType: TrackingType.NONE,
      minQuantity: 10,
    };

    return request(app.getHttpServer())
      .post('/products')
      .send(createProductDto)
      .expect(201)
      .expect((res) => {
        expect(res.body.name).toBe(createProductDto.name);
        expect(res.body.code).toBe(createProductDto.code);
      });
  });

  it('/products (GET)', () => {
    return request(app.getHttpServer())
      .get('/products')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
