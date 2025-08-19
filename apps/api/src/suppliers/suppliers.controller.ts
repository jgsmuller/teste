import { Controller, Get, Param } from '@nestjs/common'
import { SuppliersService } from './suppliers.service'
@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly service: SuppliersService) {}
  @Get() list() { return this.service.list() }
  @Get(':id') get(@Param('id') id: string) { return this.service.get(id) }
}
