import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Lot, LotDocument } from '../../../database/schemas/lot.schema';

@Injectable()
export class LotTrackingService {
  constructor(@InjectModel('Lot') private lotModel: Model<LotDocument>) {}

  async createLot(
    productId: string,
    productSku: string,
    lotCode: string,
    originalQuantity: number,
    warehouseId?: string,
    expirationDate?: Date,
    purchaseReceiptId?: string,
    unitCost?: number,
    currency?: string,
  ): Promise<Lot> {
    const lot = new this.lotModel({
      lotCode,
      productId,
      productSku,
      warehouseId,
      originalQuantity,
      remainingQuantity: originalQuantity,
      expirationDate,
      purchaseReceiptId,
      unitCost,
      currency,
    });

    return lot.save();
  }

  async consumeFromLot(lotCode: string, quantity: number): Promise<boolean> {
    const lot = await this.lotModel.findOne({ lotCode });

    if (!lot || lot.remainingQuantity < quantity) {
      return false;
    }

    lot.remainingQuantity -= quantity;
    await lot.save();
    return true;
  }

  async getAvailableLots(
    productId: string,
    warehouseId?: string,
  ): Promise<Lot[]> {
    const query: Record<string, any> = {
      productId,
      remainingQuantity: { $gt: 0 },
    };

    if (warehouseId) {
      query.warehouseId = warehouseId;
    }

    return this.lotModel.find(query).sort({ expirationDate: 1 }).exec();
  }

  async getLotByCode(lotCode: string): Promise<Lot | null> {
    return this.lotModel.findOne({ lotCode }).exec();
  }

  async updateLotQuantity(
    lotCode: string,
    newRemainingQuantity: number,
  ): Promise<Lot | null> {
    return this.lotModel
      .findOneAndUpdate(
        { lotCode },
        { remainingQuantity: newRemainingQuantity },
        { new: true },
      )
      .exec();
  }

  async getExpiredLots(warehouseId?: string): Promise<Lot[]> {
    const query: Record<string, any> = {
      expirationDate: { $lt: new Date() },
      remainingQuantity: { $gt: 0 },
    };

    if (warehouseId) {
      query.warehouseId = warehouseId;
    }

    return this.lotModel.find(query).sort({ expirationDate: 1 }).exec();
  }

  async getNearExpiryLots(
    days: number = 30,
    warehouseId?: string,
  ): Promise<Lot[]> {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);

    const query: Record<string, any> = {
      expirationDate: {
        $gte: new Date(),
        $lte: futureDate,
      },
      remainingQuantity: { $gt: 0 },
    };

    if (warehouseId) {
      query.warehouseId = warehouseId;
    }

    return this.lotModel.find(query).sort({ expirationDate: 1 }).exec();
  }
}
