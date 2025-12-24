import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  SerialNumber,
  SerialNumberDocument,
} from '../../../database/schemas/serial-number.schema';

@Injectable()
export class SerialTrackingService {
  constructor(
    @InjectModel('SerialNumber')
    private serialNumberModel: Model<SerialNumberDocument>,
  ) {}

  async addSerialNumbers(
    productId: string,
    productSku: string,
    serialNumbers: string[],
    warehouseId?: string,
    lotCode?: string,
    expirationDate?: Date,
    purchaseReceiptId?: string,
  ): Promise<SerialNumber[]> {
    // Check for existing serial numbers
    const existingSerials = await this.serialNumberModel.find({
      serialNumber: { $in: serialNumbers },
    });

    if (existingSerials.length > 0) {
      const duplicates = existingSerials.map((s) => s.serialNumber);
      throw new BadRequestException(
        `Serial numbers already exist: ${duplicates.join(', ')}`,
      );
    }

    const serialDocs = serialNumbers.map((serialNumber) => ({
      serialNumber,
      productId,
      productSku,
      warehouseId,
      status: 'AVAILABLE',
      lotCode,
      expirationDate,
      purchaseReceiptId,
    }));

    return this.serialNumberModel.insertMany(serialDocs);
  }

  async markSerialNumbersAsSold(
    serialNumbers: string[],
    saleId: string,
  ): Promise<void> {
    // Check if all serials exist and are available
    const serials = await this.serialNumberModel.find({
      serialNumber: { $in: serialNumbers },
    });

    const unavailableSerials = serials.filter(
      (serial) => serial.status !== 'AVAILABLE',
    );

    if (unavailableSerials.length > 0) {
      const unavailable = unavailableSerials.map((s) => s.serialNumber);
      throw new BadRequestException(
        `Serial numbers not available for sale: ${unavailable.join(', ')}`,
      );
    }

    if (serials.length !== serialNumbers.length) {
      const found = serials.map((s) => s.serialNumber);
      const notFound = serialNumbers.filter((sn) => !found.includes(sn));
      throw new BadRequestException(
        `Serial numbers not found: ${notFound.join(', ')}`,
      );
    }

    // Mark as sold
    await this.serialNumberModel.updateMany(
      { serialNumber: { $in: serialNumbers } },
      {
        status: 'SOLD',
        saleId,
      },
    );
  }

  async getAvailableSerialNumbers(
    productId: string,
    warehouseId?: string,
  ): Promise<string[]> {
    const query: Record<string, any> = {
      productId,
      status: 'AVAILABLE',
    };

    if (warehouseId) {
      query.warehouseId = warehouseId;
    }

    const serials = await this.serialNumberModel.find(query).exec();
    return serials.map((serial) => serial.serialNumber);
  }

  async getSerialNumberDetails(
    serialNumber: string,
  ): Promise<SerialNumber | null> {
    return this.serialNumberModel.findOne({ serialNumber }).exec();
  }

  async reserveSerialNumbers(
    serialNumbers: string[],
    reservationId: string,
  ): Promise<void> {
    const result = await this.serialNumberModel.updateMany(
      {
        serialNumber: { $in: serialNumbers },
        status: 'AVAILABLE',
      },
      {
        status: 'RESERVED',
        reservationId,
      },
    );

    if (result.modifiedCount !== serialNumbers.length) {
      throw new BadRequestException(
        'Some serial numbers are not available for reservation',
      );
    }
  }

  async releaseReservedSerialNumbers(serialNumbers: string[]): Promise<void> {
    await this.serialNumberModel.updateMany(
      {
        serialNumber: { $in: serialNumbers },
        status: 'RESERVED',
      },
      {
        status: 'AVAILABLE',
        $unset: { reservationId: 1 },
      },
    );
  }

  async markSerialNumbersAsDamaged(
    serialNumbers: string[],
    reason?: string,
  ): Promise<void> {
    await this.serialNumberModel.updateMany(
      { serialNumber: { $in: serialNumbers } },
      {
        status: 'DAMAGED',
        notes: reason,
      },
    );
  }

  async getSerialNumbersByStatus(
    productId: string,
    status: string,
    warehouseId?: string,
  ): Promise<SerialNumber[]> {
    const query: Record<string, any> = {
      productId,
      status,
    };

    if (warehouseId) {
      query.warehouseId = warehouseId;
    }

    return this.serialNumberModel.find(query).exec();
  }

  async validateSerialNumbers(
    productId: string,
    serialNumbers: string[],
  ): Promise<{ valid: string[]; invalid: string[] }> {
    const serials = await this.serialNumberModel.find({
      productId,
      serialNumber: { $in: serialNumbers },
      status: 'AVAILABLE',
    });

    const valid = serials.map((s) => s.serialNumber);
    const invalid = serialNumbers.filter((sn) => !valid.includes(sn));

    return { valid, invalid };
  }
}
