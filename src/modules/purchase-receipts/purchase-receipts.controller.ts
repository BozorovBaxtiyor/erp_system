import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { PurchaseReceiptsService } from './purchase-receipts.service';
import { CreatePurchaseReceiptDto, UpdatePurchaseReceiptDto } from './dto';

@Controller('purchase-receipts')
export class PurchaseReceiptsController {
  constructor(
    private readonly purchaseReceiptsService: PurchaseReceiptsService,
  ) {}

  @Post()
  create(@Body() createDto: CreatePurchaseReceiptDto) {
    return this.purchaseReceiptsService.create(createDto);
  }

  @Get()
  findAll() {
    return this.purchaseReceiptsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.purchaseReceiptsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDto: UpdatePurchaseReceiptDto) {
    return this.purchaseReceiptsService.update(id, updateDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.purchaseReceiptsService.remove(id);
  }
}
