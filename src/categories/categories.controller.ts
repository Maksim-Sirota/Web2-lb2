import { Body, Controller, Get, Post } from '@nestjs/common';
import { CategoriesService } from './categories.service';

import * as nestjsPaginate from 'nestjs-paginate';
import { CreateCategoryDto } from './dto/create-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  findAll(@nestjsPaginate.Paginate() query: nestjsPaginate.PaginateQuery) {
    return this.categoriesService.findAll(query);
  }
  @Post()
  create(@Body() dto: CreateCategoryDto) {
    return this.categoriesService.create(dto);
  }
}
