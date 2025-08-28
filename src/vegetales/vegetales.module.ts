import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vegetal } from './vegetal.entity';
import { VegetalesService } from './vegetales.service';
import { VegetalesController } from './vegetales.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Vegetal])],
  providers: [VegetalesService],
  controllers: [VegetalesController],
})
export class VegetalesModule {}
