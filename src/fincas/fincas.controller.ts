import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  UseGuards,
  NotFoundException,
  ParseIntPipe,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { FincasService } from './fincas.service';
import { CreateFincaDto } from './dto/create-finca.dto';
import { UpdateFincaDto } from './dto/update-finca.dto';

@Controller('fincas')
export class FincasController {
  constructor(private readonly fincasService: FincasService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.fincasService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const finca = await this.fincasService.findOne(id);
    if (!finca) {
      throw new NotFoundException('Finca no encontrada');
    }
    return finca;
  }

  @Post()
  create(@Body() createFincaDto: CreateFincaDto) {
    return this.fincasService.create(createFincaDto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateFincaDto: UpdateFincaDto,
  ) {
    return this.fincasService.update(id, updateFincaDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.fincasService.remove(id);
  }
}
