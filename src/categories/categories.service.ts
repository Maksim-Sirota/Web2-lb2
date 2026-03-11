import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginateQuery, paginate } from 'nestjs-paginate';

import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async create(dto: CreateCategoryDto): Promise<Category> {
    const category = this.categoryRepo.create(dto);
    return await this.categoryRepo.save(category);
  }

  findAll(query: PaginateQuery) {
    return paginate(query, this.categoryRepo, {
      relations: ['products'], 
      sortableColumns: ['id', 'name', 'created_at'],
      defaultSortBy: [['id', 'DESC']],
    });
  }

  async findOne(id: number): Promise<Category | null> {
    return this.categoryRepo.findOne({
      where: { id },
      relations: ['products'], 
    });
  }
}