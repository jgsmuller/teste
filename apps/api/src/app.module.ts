import { Module } from '@nestjs/common'
import { SuppliersModule } from './suppliers/suppliers.module'
import { OrdersModule } from './orders/orders.module'
import { PrismaModule } from './prisma/prisma.module'
@Module({ imports: [PrismaModule, SuppliersModule, OrdersModule] })
export class AppModule {}
