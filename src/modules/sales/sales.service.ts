import { Injectable } from '@nestjs/common';
import { CreateSaleDto, UpdateSaleDto } from './dto';
import { SaleEntity } from './entities/sale.entity';
import { DocumentStatus } from '../../common/constants';

@Injectable()
export class SalesService {
  private sales: SaleEntity[] = [];

  create(createDto: CreateSaleDto): SaleEntity {
    const sale: SaleEntity = {
      ...createDto,
      _id: Date.now().toString(),
      documentNumber: this.generateDocumentNumber(),
      status: createDto.status || DocumentStatus.DRAFT,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.sales.push(sale);
    return sale;
  }

  findAll(): SaleEntity[] {
    return this.sales;
  }

  findOne(id: string): SaleEntity | null {
    return this.sales.find((sale) => sale._id === id) || null;
  }

  update(id: string, updateDto: UpdateSaleDto): SaleEntity | null {
    const index = this.sales.findIndex((sale) => sale._id === id);
    if (index === -1) return null;

    this.sales[index] = {
      ...this.sales[index],
      ...updateDto,
      updatedAt: new Date(),
    };

    return this.sales[index];
  }

  remove(id: string): boolean {
    const index = this.sales.findIndex((sale) => sale._id === id);
    if (index === -1) return false;

    this.sales.splice(index, 1);
    return true;
  }

  private generateDocumentNumber(): string {
    const date = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const sequence = this.sales.length + 1;
    return `SL-${date}-${sequence.toString().padStart(4, '0')}`;
  }
}
