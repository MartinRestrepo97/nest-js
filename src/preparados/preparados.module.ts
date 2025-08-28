import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Preparado } from './preparado.entity';
import { PreparadosService } from './preparados.service';
import { PreparadosController } from './preparados.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Preparado])],
  providers: [PreparadosService],
  controllers: [PreparadosController],
})
export class PreparadosModule {}
