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
import { AgricultoresService } from './agricultores.service';
import { CreateAgricultorDto } from './dto/create-agricultor.dto';
import { UpdateAgricultorDto } from './dto/update-agricultor.dto';

@Controller('agricultores')
export class AgricultoresController {
  constructor(private readonly agricultoresService: AgricultoresService) {}

  @Get()
  findAll() {
    return this.agricultoresService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const agricultor = await this.agricultoresService.findOne(id);
    if (!agricultor) {
      throw new NotFoundException('Agricultor no encontrado');
    }
    return agricultor;
  }

  @Post()
  create(@Body() createAgricultorDto: CreateAgricultorDto) {
    return this.agricultoresService.create(createAgricultorDto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAgricultorDto: UpdateAgricultorDto,
  ) {
    return this.agricultoresService.update(id, updateAgricultorDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.agricultoresService.remove(id);
  }
}
