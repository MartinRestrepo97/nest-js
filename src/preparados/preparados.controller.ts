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
import { PreparadosService } from './preparados.service';
import { CreatePreparadoDto } from './dto/create-preparado.dto';
import { UpdatePreparadoDto } from './dto/update-preparado.dto';

@Controller('preparados')
export class PreparadosController {
  constructor(private readonly preparadosService: PreparadosService) {}

  @Get()
  findAll() {
    return this.preparadosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const preparado = await this.preparadosService.findOne(id);
    if (!preparado) {
      throw new NotFoundException('Preparado no encontrado');
    }
    return preparado;
  }

  @Post()
  create(@Body() createPreparadoDto: CreatePreparadoDto) {
    return this.preparadosService.create(createPreparadoDto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePreparadoDto: UpdatePreparadoDto,
  ) {
    return this.preparadosService.update(id, updatePreparadoDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.preparadosService.remove(id);
  }
}
