import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Preparado } from './preparado.entity';
import { CreatePreparadoDto } from './dto/create-preparado.dto';
import { UpdatePreparadoDto } from './dto/update-preparado.dto';

@Injectable()
export class PreparadosService {
  constructor(
    @InjectRepository(Preparado)
    private readonly preparadoRepository: Repository<Preparado>,
  ) {}

  findAll(): Promise<Preparado[]> {
    return this.preparadoRepository.find();
  }

  findOne(id: number): Promise<Preparado | null> {
    return this.preparadoRepository.findOneBy({ id });
  }

  create(data: CreatePreparadoDto): Promise<Preparado> {
    const preparado = this.preparadoRepository.create(data);
    return this.preparadoRepository.save(preparado);
  }

  async update(
    id: number,
    data: UpdatePreparadoDto,
  ): Promise<Preparado | null> {
    await this.preparadoRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.preparadoRepository.delete(id);
  }
}
