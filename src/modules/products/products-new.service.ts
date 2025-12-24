import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TrackingType } from '../../common/constants';
import { PaginationDto } from '../../common/dto/pagination.dto';
import {
  Product,
  ProductDocument,
} from '../../database/schemas/product.schema';
import { CreateProductDto, UpdateProductDto } from './dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel('Product') private productModel: Model<ProductDocument>,
    @InjectModel('PurchaseReceipt') private purchaseReceiptModel: Model<any>,
    @InjectModel('Sale') private saleModel: Model<any>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    // Validate SKU uniqueness
    const existingProduct = await this.productModel.findOne({
      sku: createProductDto.sku,
    });

    if (existingProduct) {
      throw new BadRequestException('Product with this SKU already exists');
    }

    // Validate variant parent rules
    if (
      createProductDto.isVariantParent &&
      createProductDto.trackingType !== TrackingType.VARIANT
    ) {
      throw new BadRequestException(
        'Variant parent must have VARIANT tracking type',
      );
    }

    if (createProductDto.parentProductId) {
      const parentProduct = await this.productModel.findById(
        createProductDto.parentProductId,
      );
      if (!parentProduct || !parentProduct.isVariantParent) {
        throw new BadRequestException('Invalid parent product ID');
      }
    }

    const product = new this.productModel(createProductDto);
    return product.save();
  }

  async findAll(
    paginationDto?: PaginationDto,
    filters?: {
      search?: string;
      category?: string;
      trackingType?: string;
      isActive?: boolean;
    },
  ) {
    const { page = 1, limit = 10 } = paginationDto || {};
    const skip = (page - 1) * limit;

    // Build filter query
    const query: Record<string, any> = {};

    if (filters?.isActive !== undefined) {
      query.isActive = filters.isActive;
    }

    if (filters?.category) {
      query.category = { $regex: filters.category, $options: 'i' };
    }

    if (filters?.trackingType) {
      query.trackingType = filters.trackingType;
    }

    if (filters?.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: 'i' } },
        { sku: { $regex: filters.search, $options: 'i' } },
        { barcode: { $regex: filters.search, $options: 'i' } },
      ];
    }

    const [products, total] = await Promise.all([
      this.productModel.find(query).skip(skip).limit(limit).exec(),
      this.productModel.countDocuments(query).exec(),
    ]);

    return {
      data: products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productModel.findById(id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async findVariants(parentId: string): Promise<Product[]> {
    const parentProduct = await this.findOne(parentId);

    if (!parentProduct.isVariantParent) {
      throw new BadRequestException('Product is not a variant parent');
    }

    return this.productModel.find({ parentProductId: parentId });
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findOne(id);

    // Check if product is used in confirmed documents
    const isUsedInDocuments = await this.checkProductUsage(id);

    if (isUsedInDocuments) {
      // Block changes to critical fields
      const blockedFields = ['sku', 'trackingType'];
      for (const field of blockedFields) {
        if (
          updateProductDto[field] &&
          updateProductDto[field] !== product[field]
        ) {
          throw new BadRequestException(
            `Cannot change ${field} - product is used in confirmed documents`,
          );
        }
      }
    }

    // Validate SKU uniqueness if changing
    if (updateProductDto.sku && updateProductDto.sku !== product.sku) {
      const existingProduct = await this.productModel.findOne({
        sku: updateProductDto.sku,
        _id: { $ne: id },
      });

      if (existingProduct) {
        throw new BadRequestException('Product with this SKU already exists');
      }
    }

    const updatedProduct = await this.productModel.findByIdAndUpdate(
      id,
      { ...updateProductDto, updatedAt: new Date() },
      { new: true },
    );

    return updatedProduct!;
  }

  async remove(id: string): Promise<Product> {
    // const product = await this.findOne(id);

    // Check if product is used in confirmed documents
    const isUsedInDocuments = await this.checkProductUsage(id);

    if (isUsedInDocuments) {
      // Soft delete only
      const updatedProduct = await this.productModel.findByIdAndUpdate(
        id,
        { isActive: false, updatedAt: new Date() },
        { new: true },
      );
      return updatedProduct!;
    }

    // If not used, can be hard deleted (but we'll soft delete for consistency)
    const updatedProduct = await this.productModel.findByIdAndUpdate(
      id,
      { isActive: false, updatedAt: new Date() },
      { new: true },
    );

    return updatedProduct!;
  }

  private async checkProductUsage(productId: string): Promise<boolean> {
    // Check if product is used in confirmed purchase receipts
    const usedInPurchases = await this.purchaseReceiptModel.exists({
      'lines.productId': productId,
      status: 'CONFIRMED',
    });

    // Check if product is used in confirmed sales
    const usedInSales = await this.saleModel.exists({
      'lines.productId': productId,
      status: 'CONFIRMED',
    });

    return !!(usedInPurchases || usedInSales);
  }
}
