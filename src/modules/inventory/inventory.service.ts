import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Inventory,
  InventoryDocument,
  StockMovement,
  StockMovementDocument,
} from '../../database/schemas/inventory.schema';
import { CheckAvailabilityDto } from './dto/check-availability.dto';
import { StockDecreaseDto } from './dto/stock-decrease.dto';
import { StockIncreaseDto } from './dto/stock-increase.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel('Inventory') private inventoryModel: Model<InventoryDocument>,
    @InjectModel('StockMovement')
    private stockMovementModel: Model<StockMovementDocument>,
  ) {}

  async increaseStock(stockIncreaseDto: StockIncreaseDto): Promise<Inventory> {
    const {
      productId,
      productSku,
      quantity,
      warehouseId,
      unitCost,
      currency,
      referenceDocumentType,
      referenceDocumentId,
      notes,
    } = stockIncreaseDto;

    // Find existing inventory
    let inventory = await this.inventoryModel.findOne({
      productId,
      warehouseId: warehouseId || { $exists: false },
    });

    if (inventory) {
      // Update existing inventory
      inventory.quantity += quantity;
      inventory.availableQuantity += quantity;
      inventory.lastMovementDate = new Date();

      // Update average cost if provided
      if (unitCost) {
        const totalCost =
          (inventory.averageCost || 0) * (inventory.quantity - quantity) +
          unitCost * quantity;
        inventory.averageCost = totalCost / inventory.quantity;
      }

      await inventory.save();
    } else {
      // Create new inventory record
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

    // Record stock movement
    await this.recordStockMovement({
      productId,
      productSku,
      warehouseId,
      movementType: 'IN',
      quantity,
      unitCost,
      currency,
      referenceDocumentType,
      referenceDocumentId,
      notes,
    });

    return inventory;
  }

  async decreaseStock(stockDecreaseDto: StockDecreaseDto): Promise<Inventory> {
    const {
      productId,
      quantity,
      warehouseId,
      referenceDocumentType,
      referenceDocumentId,
      notes,
    } = stockDecreaseDto;

    // Find existing inventory
    const inventory = await this.inventoryModel.findOne({
      productId,
      warehouseId: warehouseId || { $exists: false },
    });

    if (!inventory) {
      throw new NotFoundException('Inventory not found for this product');
    }

    if (inventory.availableQuantity < quantity) {
      throw new BadRequestException('Insufficient stock available');
    }

    // Update inventory
    inventory.quantity -= quantity;
    inventory.availableQuantity -= quantity;
    inventory.lastMovementDate = new Date();

    await inventory.save();

    // Record stock movement
    await this.recordStockMovement({
      productId,
      productSku: inventory.productSku,
      warehouseId,
      movementType: 'OUT',
      quantity,
      unitCost: inventory.averageCost,
      currency: inventory.currency,
      referenceDocumentType,
      referenceDocumentId,
      notes,
    });

    return inventory;
  }

  async checkAvailability(checkAvailabilityDto: CheckAvailabilityDto): Promise<{
    available: boolean;
    currentStock: number;
    availableStock: number;
  }> {
    const { productId, quantity, warehouseId } = checkAvailabilityDto;

    const inventory = await this.inventoryModel.findOne({
      productId,
      warehouseId: warehouseId || { $exists: false },
    });

    const currentStock = inventory?.quantity || 0;
    const availableStock = inventory?.availableQuantity || 0;
    const available = availableStock >= quantity;

    return {
      available,
      currentStock,
      availableStock,
    };
  }

  async getInventoryByProduct(
    productId: string,
    warehouseId?: string,
  ): Promise<Inventory | null> {
    return this.inventoryModel.findOne({
      productId,
      warehouseId: warehouseId || { $exists: false },
    });
  }

  async getAllInventory(warehouseId?: string): Promise<Inventory[]> {
    const query = warehouseId ? { warehouseId } : {};
    return this.inventoryModel.find(query);
  }

  async getLowStockItems(warehouseId?: string): Promise<Inventory[]> {
    const query = warehouseId ? { warehouseId } : {};
    return this.inventoryModel.aggregate([
      { $match: query },
      {
        $lookup: {
          from: 'products',
          localField: 'productId',
          foreignField: '_id',
          as: 'product',
        },
      },
      { $unwind: '$product' },
      {
        $match: {
          $expr: {
            $lt: ['$quantity', '$product.minStockLevel'],
          },
        },
      },
    ]);
  }

  private async recordStockMovement(movementData: {
    productId: string;
    productSku: string;
    warehouseId?: string;
    movementType: string;
    quantity: number;
    unitCost?: number;
    currency?: string;
    referenceDocumentType?: string;
    referenceDocumentId?: string;
    notes?: string;
  }): Promise<StockMovement> {
    const movement = new this.stockMovementModel(movementData);
    return movement.save();
  }

  async getStockMovements(
    productId?: string,
    warehouseId?: string,
    limit: number = 50,
  ): Promise<StockMovement[]> {
    const query: Record<string, any> = {};

    if (productId) {
      query.productId = productId;
    }

    if (warehouseId) {
      query.warehouseId = warehouseId;
    }

    return this.stockMovementModel
      .find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .exec();
  }
}
