import { IsString, IsOptional } from 'class-validator';

export class CreatePreparadoDto {
  @IsString()
  nombre: string;

  @IsString()
  preparacion: string;

  @IsString()
  observaciones: string;

  @IsOptional()
  @IsString()
  imagen?: string;
}
