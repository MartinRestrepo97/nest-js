import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  NotFoundException,
  ParseIntPipe,
} from '@nestjs/common';
import { VegetalesService } from './vegetales.service';
import { CreateVegetalDto } from './dto/create-vegetal.dto';
import { UpdateVegetalDto } from './dto/update-vegetal.dto';

@Controller('vegetales')
export class VegetalesController {
  constructor(private readonly vegetalesService: VegetalesService) {}

  @Get()
  findAll() {
    return this.vegetalesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const vegetal = await this.vegetalesService.findOne(id);
    if (!vegetal) {
      throw new NotFoundException('Vegetal no encontrado');
    }
    return vegetal;
  }

  @Post()
  create(@Body() createVegetalDto: CreateVegetalDto) {
    return this.vegetalesService.create(createVegetalDto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateVegetalDto: UpdateVegetalDto,
  ) {
    return this.vegetalesService.update(id, updateVegetalDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.vegetalesService.remove(id);
  }
}
