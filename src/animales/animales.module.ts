import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Animal } from './animal.entity';
import { AnimalesService } from './animales.service';
import { AnimalesController } from './animales.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Animal])],
  providers: [AnimalesService],
  controllers: [AnimalesController],
})
export class AnimalesModule {}
