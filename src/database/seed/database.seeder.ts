import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DocumentStatus, TrackingType } from '../../common/constants';
import { InventoryDocument } from '../schemas/inventory.schema';
import { LotDocument } from '../schemas/lot.schema';
import { ProductDocument } from '../schemas/product.schema';
import { PurchaseReceiptDocument } from '../schemas/purchase-receipt.schema';
import { SaleDocument } from '../schemas/sales.schema';
import { SerialNumberDocument } from '../schemas/serial-number.schema';

@Injectable()
export class DatabaseSeeder {
  private readonly logger = new Logger(DatabaseSeeder.name);

  constructor(
    @InjectModel('Product') private productModel: Model<ProductDocument>,
    @InjectModel('PurchaseReceipt')
    private purchaseReceiptModel: Model<PurchaseReceiptDocument>,
    @InjectModel('Sale') private saleModel: Model<SaleDocument>,
    @InjectModel('Inventory') private inventoryModel: Model<InventoryDocument>,
    @InjectModel('SerialNumber')
    private serialNumberModel: Model<SerialNumberDocument>,
    @InjectModel('Lot') private lotModel: Model<LotDocument>,
  ) {}

  async seed(): Promise<void> {
    try {
      this.logger.log('Starting database seeding...');

      // Clear existing data
      await this.clearDatabase();

      // Seed products
      const products = await this.seedProducts();

      // Seed purchase receipts
      const purchaseReceipts = await this.seedPurchaseReceipts(products);

      // Seed sales
      await this.seedSales(products);

      // Seed additional inventory data
      await this.seedSerialNumbers(products);
      await this.seedLots(products);

      this.logger.log('Database seeding completed successfully!');
    } catch (error) {
      this.logger.error('Database seeding failed:', error);
      throw error;
    }
  }

  private async clearDatabase(): Promise<void> {
    this.logger.log('Clearing existing data...');

    await Promise.all([
      this.productModel.deleteMany({}),
      this.purchaseReceiptModel.deleteMany({}),
      this.saleModel.deleteMany({}),
      this.inventoryModel.deleteMany({}),
      this.serialNumberModel.deleteMany({}),
      this.lotModel.deleteMany({}),
    ]);
  }

  private async seedProducts(): Promise<any[]> {
    this.logger.log('Seeding products...');

    const products = [
      // Simple products
      {
        name: 'Guruch Basmati',
        sku: 'RICE-BASMATI-001',
        barcode: '1234567890123',
        category: 'Oziq-ovqat',
        unitOfMeasure: 'kg',
        trackingType: TrackingType.SIMPLE,
        minStockLevel: 100,
        defaultPurchasePrice: 15000,
        defaultSalePrice: 18000,
        isActive: true,
        description: 'Yuqori sifatli Basmati guruchi',
      },
      {
        name: 'Stul Plastik',
        sku: 'CHAIR-PLASTIC-001',
        barcode: '2345678901234',
        category: 'Mebel',
        unitOfMeasure: 'dona',
        trackingType: TrackingType.SIMPLE,
        minStockLevel: 50,
        defaultPurchasePrice: 45000,
        defaultSalePrice: 55000,
        isActive: true,
      },

      // Expirable products
      {
        name: 'Sut',
        sku: 'MILK-FRESH-001',
        barcode: '3456789012345',
        category: 'Sut mahsulotlari',
        unitOfMeasure: 'litr',
        trackingType: TrackingType.EXPIRABLE,
        minStockLevel: 20,
        defaultPurchasePrice: 8000,
        defaultSalePrice: 10000,
        isActive: true,
        description: 'Yangi sut',
      },
      {
        name: 'Antibiotik Amoxicillin',
        sku: 'MED-AMOX-500',
        barcode: '4567890123456',
        category: 'Dorilar',
        unitOfMeasure: 'quti',
        trackingType: TrackingType.EXPIRABLE,
        minStockLevel: 10,
        defaultPurchasePrice: 25000,
        defaultSalePrice: 32000,
        isActive: true,
        description: '500mg antibiotik',
      },

      // Serialized products
      {
        name: 'iPhone 15',
        sku: 'PHONE-IPHONE-15',
        barcode: '5678901234567',
        category: 'Elektronika',
        unitOfMeasure: 'dona',
        trackingType: TrackingType.SERIALIZED,
        minStockLevel: 5,
        defaultPurchasePrice: 12000000,
        defaultSalePrice: 14000000,
        isActive: true,
        description: 'Apple iPhone 15 128GB',
      },
      {
        name: 'Noutbuk Dell Inspiron',
        sku: 'LAPTOP-DELL-INS',
        barcode: '6789012345678',
        category: 'Elektronika',
        unitOfMeasure: 'dona',
        trackingType: TrackingType.SERIALIZED,
        minStockLevel: 3,
        defaultPurchasePrice: 8500000,
        defaultSalePrice: 10000000,
        isActive: true,
        description: 'Dell Inspiron 15 i5 8GB RAM',
      },

      // Lot tracked products
      {
        name: 'Tsement M400',
        sku: 'CEMENT-M400-50KG',
        barcode: '7890123456789',
        category: 'Qurilish',
        unitOfMeasure: 'qop',
        trackingType: TrackingType.LOT_TRACKED,
        minStockLevel: 100,
        defaultPurchasePrice: 85000,
        defaultSalePrice: 95000,
        isActive: true,
        description: 'M400 tsement 50kg',
      },
      {
        name: 'Farba Akril',
        sku: 'PAINT-ACRYLIC-WHITE',
        barcode: '8901234567890',
        category: 'Qurilish',
        unitOfMeasure: 'litr',
        trackingType: TrackingType.LOT_TRACKED,
        minStockLevel: 50,
        defaultPurchasePrice: 45000,
        defaultSalePrice: 55000,
        isActive: true,
        description: 'Oq akril farba',
      },

      // Variant parent
      {
        name: 'Futbolka',
        sku: 'TSHIRT-PARENT',
        category: 'Kiyim',
        unitOfMeasure: 'dona',
        trackingType: TrackingType.VARIANT,
        isActive: true,
        isVariantParent: true,
        variantAttributes: ['rang', 'olcham'],
        description: 'Futbolka asosiy mahsulot',
      },
    ];

    const savedProducts = await this.productModel.insertMany(products);

    // Create variant products
    const parentProduct = savedProducts.find((p) => p.sku === 'TSHIRT-PARENT');
    if (parentProduct) {
      const variants = [
        {
          name: 'Futbolka Qizil M',
          sku: 'TSHIRT-RED-M',
          barcode: '9012345678901',
          category: 'Kiyim',
          unitOfMeasure: 'dona',
          trackingType: TrackingType.SIMPLE,
          parentProductId: parentProduct._id.toString(),
          variantValues: { rang: 'Qizil', olcham: 'M' },
          minStockLevel: 10,
          defaultPurchasePrice: 35000,
          defaultSalePrice: 45000,
          isActive: true,
        },
        {
          name: 'Futbolka Kok L',
          sku: 'TSHIRT-BLUE-L',
          barcode: '0123456789012',
          category: 'Kiyim',
          unitOfMeasure: 'dona',
          trackingType: TrackingType.SIMPLE,
          parentProductId: parentProduct._id.toString(),
          variantValues: { rang: 'Kok', olcham: 'L' },
          minStockLevel: 10,
          defaultPurchasePrice: 35000,
          defaultSalePrice: 45000,
          isActive: true,
        },
      ];

      const variantProducts = await this.productModel.insertMany(variants);
      savedProducts.push(...variantProducts);
    }

    this.logger.log(`Seeded ${savedProducts.length} products`);
    return savedProducts;
  }

  private async seedPurchaseReceipts(products: any[]): Promise<any[]> {
    this.logger.log('Seeding purchase receipts...');

    const purchaseReceipts = [
      {
        documentNumber: 'PR-2024-001',
        supplierId: 'SUP001',
        supplierName: "Oziq-ovqat Ta'minoti LLC",
        warehouseId: 'WH001',
        warehouseName: 'Asosiy ombor',
        receiptDate: new Date('2024-12-01'),
        status: DocumentStatus.CONFIRMED,
        currency: 'UZS',
        invoiceNumber: 'INV-001',
        lines: [
          {
            productId: products
              .find((p) => p.sku === 'RICE-BASMATI-001')
              ?._id?.toString(),
            productName: 'Guruch Basmati',
            productSku: 'RICE-BASMATI-001',
            quantity: 200,
            unitPrice: 15000,
            totalPrice: 3000000,
            currency: 'UZS',
          },
          {
            productId: products
              .find((p) => p.sku === 'MILK-FRESH-001')
              ?._id?.toString(),
            productName: 'Sut',
            productSku: 'MILK-FRESH-001',
            quantity: 50,
            unitPrice: 8000,
            totalPrice: 400000,
            currency: 'UZS',
            expirationDate: new Date('2024-12-15'),
          },
        ],
        totalAmount: 3400000,
        confirmedAt: new Date('2024-12-01T10:00:00Z'),
        confirmedBy: 'admin',
        createdBy: 'admin',
      },
      {
        documentNumber: 'PR-2024-002',
        supplierId: 'SUP002',
        supplierName: 'Elektronika Dunyosi',
        warehouseId: 'WH001',
        warehouseName: 'Asosiy ombor',
        receiptDate: new Date('2024-12-05'),
        status: DocumentStatus.CONFIRMED,
        currency: 'UZS',
        lines: [
          {
            productId: products
              .find((p) => p.sku === 'PHONE-IPHONE-15')
              ?._id?.toString(),
            productName: 'iPhone 15',
            productSku: 'PHONE-IPHONE-15',
            quantity: 10,
            unitPrice: 12000000,
            totalPrice: 120000000,
            currency: 'UZS',
            serialNumbers: [
              'IP15001',
              'IP15002',
              'IP15003',
              'IP15004',
              'IP15005',
              'IP15006',
              'IP15007',
              'IP15008',
              'IP15009',
              'IP15010',
            ],
          },
        ],
        totalAmount: 120000000,
        confirmedAt: new Date('2024-12-05T14:30:00Z'),
        confirmedBy: 'admin',
        createdBy: 'admin',
      },
    ];

    const savedReceipts =
      await this.purchaseReceiptModel.insertMany(purchaseReceipts);

    // Create inventory records
    for (const receipt of savedReceipts) {
      if (receipt.status === DocumentStatus.CONFIRMED) {
        for (const line of receipt.lines) {
          await this.createOrUpdateInventory(
            line.productId,
            line.productSku,
            line.quantity,
            receipt.warehouseId,
            line.unitPrice,
            receipt.currency,
          );
        }
      }
    }

    this.logger.log(`Seeded ${savedReceipts.length} purchase receipts`);
    return savedReceipts;
  }

  private async seedSales(products: any[]): Promise<void> {
    this.logger.log('Seeding sales...');

    const sales = [
      {
        documentNumber: 'SAL-2024-001',
        customerId: 'CUST001',
        customerName: 'Ali Valiyev',
        warehouseId: 'WH001',
        warehouseName: 'Asosiy ombor',
        saleDate: new Date('2024-12-10'),
        status: DocumentStatus.CONFIRMED,
        currency: 'UZS',
        paymentType: 'naqd',
        lines: [
          {
            productId: products
              .find((p) => p.sku === 'RICE-BASMATI-001')
              ?._id?.toString(),
            productName: 'Guruch Basmati',
            productSku: 'RICE-BASMATI-001',
            quantity: 5,
            unitPrice: 18000,
            totalPrice: 90000,
            currency: 'UZS',
          },
          {
            productId: products
              .find((p) => p.sku === 'PHONE-IPHONE-15')
              ?._id?.toString(),
            productName: 'iPhone 15',
            productSku: 'PHONE-IPHONE-15',
            quantity: 1,
            unitPrice: 14000000,
            totalPrice: 14000000,
            currency: 'UZS',
            serialNumbers: ['IP15001'],
          },
        ],
        totalAmount: 14090000,
        confirmedAt: new Date('2024-12-10T09:15:00Z'),
        confirmedBy: 'admin',
        createdBy: 'admin',
      },
    ];

    const savedSales = await this.saleModel.insertMany(sales);

    // Update inventory
    for (const sale of savedSales) {
      if (sale.status === DocumentStatus.CONFIRMED) {
        for (const line of sale.lines) {
          await this.updateInventoryForSale(
            line.productId,
            line.productSku,
            line.quantity,
            sale.warehouseId,
          );
        }
      }
    }

    this.logger.log(`Seeded ${savedSales.length} sales`);
  }

  private async seedSerialNumbers(products: any[]): Promise<void> {
    this.logger.log('Seeding serial numbers...');

    const iPhone = products.find((p) => p.sku === 'PHONE-IPHONE-15');
    const laptop = products.find((p) => p.sku === 'LAPTOP-DELL-INS');

    if (iPhone) {
      const serialNumbers = [
        // Available serials
        {
          serialNumber: 'IP15011',
          productId: iPhone._id.toString(),
          productSku: iPhone.sku,
          status: 'AVAILABLE',
        },
        {
          serialNumber: 'IP15012',
          productId: iPhone._id.toString(),
          productSku: iPhone.sku,
          status: 'AVAILABLE',
        },
        {
          serialNumber: 'IP15013',
          productId: iPhone._id.toString(),
          productSku: iPhone.sku,
          status: 'AVAILABLE',
        },

        // Sold serial
        {
          serialNumber: 'IP15001',
          productId: iPhone._id.toString(),
          productSku: iPhone.sku,
          status: 'SOLD',
          saleId: 'SAL-2024-001',
        },
      ];

      await this.serialNumberModel.insertMany(serialNumbers);
    }

    if (laptop) {
      const serialNumbers = [
        {
          serialNumber: 'DELL001',
          productId: laptop._id.toString(),
          productSku: laptop.sku,
          status: 'AVAILABLE',
        },
        {
          serialNumber: 'DELL002',
          productId: laptop._id.toString(),
          productSku: laptop.sku,
          status: 'AVAILABLE',
        },
        {
          serialNumber: 'DELL003',
          productId: laptop._id.toString(),
          productSku: laptop.sku,
          status: 'AVAILABLE',
        },
      ];

      await this.serialNumberModel.insertMany(serialNumbers);
    }

    this.logger.log('Seeded serial numbers');
  }

  private async seedLots(products: any[]): Promise<void> {
    this.logger.log('Seeding lots...');

    const cement = products.find((p) => p.sku === 'CEMENT-M400-50KG');
    const paint = products.find((p) => p.sku === 'PAINT-ACRYLIC-WHITE');

    const lots: any[] = [];

    if (cement) {
      lots.push(
        {
          lotCode: 'CEM-LOT-001',
          productId: cement._id.toString(),
          productSku: cement.sku,
          warehouseId: 'WH001',
          originalQuantity: 100,
          remainingQuantity: 85,
          unitCost: 85000,
          currency: 'UZS',
        },
        {
          lotCode: 'CEM-LOT-002',
          productId: cement._id.toString(),
          productSku: cement.sku,
          warehouseId: 'WH001',
          originalQuantity: 150,
          remainingQuantity: 150,
          unitCost: 84000,
          currency: 'UZS',
        },
      );
    }

    if (paint) {
      lots.push({
        lotCode: 'PAINT-LOT-001',
        productId: paint._id.toString(),
        productSku: paint.sku,
        warehouseId: 'WH001',
        originalQuantity: 50,
        remainingQuantity: 45,
        expirationDate: new Date('2025-06-01'),
        unitCost: 45000,
        currency: 'UZS',
      });
    }

    if (lots.length > 0) {
      await this.lotModel.insertMany(lots);
    }
    this.logger.log('Seeded lots');
  }

  private async createOrUpdateInventory(
    productId: string,
    productSku: string,
    quantity: number,
    warehouseId: string,
    unitCost: number,
    currency: string,
  ): Promise<void> {
    let inventory = await this.inventoryModel.findOne({
      productId,
      warehouseId,
    });

    if (inventory) {
      const totalCost =
        (inventory.averageCost || 0) * inventory.quantity + unitCost * quantity;
      inventory.quantity += quantity;
      inventory.availableQuantity += quantity;
      inventory.averageCost = totalCost / inventory.quantity;
      inventory.lastMovementDate = new Date();
      await inventory.save();
    } else {
      inventory = new this.inventoryModel({
        productId,
        productSku,
        warehouseId,
        quantity,
        availableQuantity: quantity,
        averageCost: unitCost,
        currency,
        lastMovementDate: new Date(),
      });
      await inventory.save();
    }
  }

  private async updateInventoryForSale(
    productId: string,
    productSku: string,
    quantity: number,
    warehouseId: string,
  ): Promise<void> {
    const inventory = await this.inventoryModel.findOne({
      productId,
      warehouseId,
    });

    if (inventory) {
      inventory.quantity -= quantity;
      inventory.availableQuantity -= quantity;
      inventory.lastMovementDate = new Date();
      await inventory.save();
    }
  }
}
