import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Finca } from './finca.entity';
import { CreateFincaDto } from './dto/create-finca.dto';
import { UpdateFincaDto } from './dto/update-finca.dto';

@Injectable()
export class FincasService {
  constructor(
    @InjectRepository(Finca)
    private readonly fincaRepository: Repository<Finca>,
  ) {}

  findAll(): Promise<Finca[]> {
    return this.fincaRepository.find();
  }

  findOne(id: number): Promise<Finca | null> {
    return this.fincaRepository.findOneBy({ id });
  }

  create(data: CreateFincaDto): Promise<Finca> {
    const finca = this.fincaRepository.create(data);
    return this.fincaRepository.save(finca);
  }

  async update(id: number, data: UpdateFincaDto): Promise<Finca | null> {
    await this.fincaRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.fincaRepository.delete(id);
  }
}
