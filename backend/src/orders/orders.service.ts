import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateOrderDto } from './dto/create-order.dto.js'

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateOrderDto) {
    // Validate products and calculate total
    let total = 0
    const itemsData: { productId: string; quantity: number; price: number }[] = []

    for (const item of dto.items) {
      const product = await this.prisma.product.findUnique({ where: { id: item.productId } })
      if (!product) throw new NotFoundException(`Product ${item.productId} not found`)
      if (product.stock < item.quantity) throw new BadRequestException(`Not enough stock for ${product.name}`)

      total += product.price * item.quantity
      itemsData.push({ productId: item.productId, quantity: item.quantity, price: product.price })
    }

    // Decrease stock
    for (const item of dto.items) {
      await this.prisma.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      })
    }

    return this.prisma.order.create({
      data: {
        userId,
        total,
        items: { create: itemsData },
      },
      include: {
        items: { include: { product: { select: { id: true, name: true, imageUrl: true } } } },
      },
    })
  }

  findMyOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: {
        items: { include: { product: { select: { id: true, name: true, imageUrl: true, price: true } } } },
      },
      orderBy: { createdAt: 'desc' },
    })
  }

  findAll() {
    return this.prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        items: { include: { product: { select: { id: true, name: true } } } },
      },
      orderBy: { createdAt: 'desc' },
    })
  }

  async updateStatus(id: string, status: string) {
    const order = await this.prisma.order.findUnique({ where: { id } })
    if (!order) throw new NotFoundException()
    return this.prisma.order.update({ where: { id }, data: { status: status as any } })
  }
}
