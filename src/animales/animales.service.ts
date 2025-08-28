import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Animal } from './animal.entity';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';

@Injectable()
export class AnimalesService {
  constructor(
    @InjectRepository(Animal)
    private readonly animalRepository: Repository<Animal>,
  ) {}

  findAll(): Promise<Animal[]> {
    return this.animalRepository.find();
  }

  findOne(id: number): Promise<Animal | null> {
    return this.animalRepository.findOneBy({ id });
  }

  create(data: CreateAnimalDto): Promise<Animal> {
    const animal = this.animalRepository.create(data);
    return this.animalRepository.save(animal);
  }

  async update(id: number, data: UpdateAnimalDto): Promise<Animal | null> {
    await this.animalRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.animalRepository.delete(id);
  }
}
