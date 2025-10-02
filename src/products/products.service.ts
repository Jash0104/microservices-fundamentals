import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../general/prisma';
import { PaginationDto } from 'src/common';
import { Product } from 'generated/prisma';

@Injectable()
export class ProductsService {
  private readonly logger = new Logger('ProductsService');

  constructor(private readonly prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    const product = await this.prisma.product.create({
      data: createProductDto,
    });
    this.logger.log(`Product created with id: ${product.id}`);
    return product;
  }

  async findAll( { page = 1, take = 10 }: PaginationDto ) {
    const skip = (page - 1) * take;
    const productsNumber = await this.prisma.product.count({ where: { available: true }});

    const products = await this.prisma.product.findMany({
      skip,
      take,
      where: { available: true },
    });

    return {
      data: <Product[]> products,
      actualPage: page,
      totalPages: Math.ceil(productsNumber / take),
      take,
    };
  }

  async findOne(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id,  available: true },
    });

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    await this.findOne(id); // Verifica que existe

    const product = await this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });

    return product;
  }

  async remove(id: number) {
    await this.findOne(id); // Verifica que existe

    const product = await this.prisma.product.update({
      where: { id },
      data: { available: false },
    });
    
    return product;
  }
}
