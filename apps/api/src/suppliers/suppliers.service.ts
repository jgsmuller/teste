import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
@Injectable()
export class SuppliersService {
  constructor(private prisma: PrismaService) {}
  list() { return this.prisma.supplier.findMany({ orderBy: { name: 'asc' } }) }
  get(id: string) { return this.prisma.supplier.findUnique({ where: { id }, include: { certificates: true, products: true } }) }
}
