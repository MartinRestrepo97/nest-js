import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vegetal } from './vegetal.entity';
import { CreateVegetalDto } from './dto/create-vegetal.dto';
import { UpdateVegetalDto } from './dto/update-vegetal.dto';

@Injectable()
export class VegetalesService {
  constructor(
    @InjectRepository(Vegetal)
    private readonly vegetalRepository: Repository<Vegetal>,
  ) {}

  findAll(): Promise<Vegetal[]> {
    return this.vegetalRepository.find();
  }

  findOne(id: number): Promise<Vegetal | null> {
    return this.vegetalRepository.findOneBy({ id });
  }

  create(data: CreateVegetalDto): Promise<Vegetal> {
    const vegetal = this.vegetalRepository.create(data);
    return this.vegetalRepository.save(vegetal);
  }

  async update(id: number, data: UpdateVegetalDto): Promise<Vegetal | null> {
    await this.vegetalRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.vegetalRepository.delete(id);
  }
}
