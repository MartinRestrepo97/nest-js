import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agricultor } from './agricultor.entity';
import { CreateAgricultorDto } from './dto/create-agricultor.dto';
import { UpdateAgricultorDto } from './dto/update-agricultor.dto';

@Injectable()
export class AgricultoresService {
  constructor(
    @InjectRepository(Agricultor)
    private readonly agricultorRepository: Repository<Agricultor>,
  ) {}

  findAll(): Promise<Agricultor[]> {
    return this.agricultorRepository.find();
  }

  findOne(id: number): Promise<Agricultor | null> {
    return this.agricultorRepository.findOneBy({ id });
  }

  create(data: CreateAgricultorDto): Promise<Agricultor> {
    const agricultor = this.agricultorRepository.create(data);
    return this.agricultorRepository.save(agricultor);
  }

  /**
   * Actualiza un agricultor y retorna el resultado. Puede retornar null si no existe.
   */
  async update(
    id: number,
    data: UpdateAgricultorDto,
  ): Promise<Agricultor | null> {
    await this.agricultorRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.agricultorRepository.delete(id);
  }
}
