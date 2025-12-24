import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { TrackingType } from '../../../common/constants';

export class CreateProductDto {
  @ApiProperty({ description: 'Product name' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'Unique product SKU' })
  @IsString()
  @IsNotEmpty()
  sku: string;

  @ApiPropertyOptional({ description: 'Product barcode' })
  @IsOptional()
  @IsString()
  barcode?: string;

  @ApiPropertyOptional({ description: 'Product category' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiProperty({ description: 'Unit of measure' })
  @IsString()
  @IsNotEmpty()
  unitOfMeasure: string;

  @ApiProperty({ enum: TrackingType, description: 'Product tracking type' })
  @IsEnum(TrackingType)
  trackingType: TrackingType;

  @ApiPropertyOptional({ description: 'Minimum stock level', default: 0 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  minStockLevel?: number;

  @ApiPropertyOptional({ description: 'Default purchase price' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  defaultPurchasePrice?: number;

  @ApiPropertyOptional({ description: 'Default sale price' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  defaultSalePrice?: number;

  @ApiPropertyOptional({ description: 'Is product active', default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ description: 'Is variant parent', default: false })
  @IsOptional()
  @IsBoolean()
  isVariantParent?: boolean;

  @ApiPropertyOptional({ description: 'Parent product ID for variants' })
  @IsOptional()
  @IsString()
  parentProductId?: string;

  @ApiPropertyOptional({
    description: 'Variant attributes for parent products',
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  variantAttributes?: string[];

  @ApiPropertyOptional({ description: 'Variant values for child products' })
  @IsOptional()
  variantValues?: Record<string, string>;

  @ApiPropertyOptional({ description: 'Product description' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Additional notes' })
  @IsOptional()
  @IsString()
  notes?: string;
}
