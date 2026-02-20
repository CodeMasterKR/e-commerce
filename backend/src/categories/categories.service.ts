import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js'
import { CreateCategoryDto } from './dto/create-category.dto.js'

@Injectable()
export class CategoriesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.category.findMany({ orderBy: { name: 'asc' } })
  }

  findOne(id: string) {
    return this.prisma.category.findUnique({ where: { id } })
  }

  async create(dto: CreateCategoryDto) {
    const exists = await this.prisma.category.findUnique({ where: { slug: dto.slug } })
    if (exists) throw new ConflictException('Slug already exists')
    return this.prisma.category.create({ data: dto })
  }

  async remove(id: string) {
    const cat = await this.prisma.category.findUnique({ where: { id } })
    if (!cat) throw new NotFoundException()
    return this.prisma.category.delete({ where: { id } })
  }
}
