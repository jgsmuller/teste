import { Body, Controller, Post } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
@Controller('orders')
export class OrdersController {
  constructor(private prisma: PrismaService) {}
  @Post()
  async create(@Body() body: { supplierId: string; productId: string; quantity: number; escrow: boolean; extras: string[] }) {
    const order = await this.prisma.order.create({ data: {
      supplierId: body.supplierId, productId: body.productId, quantity: body.quantity, escrow: body.escrow, extras: body.extras, status: 'Producao'
    }})
    return order
  }
}
