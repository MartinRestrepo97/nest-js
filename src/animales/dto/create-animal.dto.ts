import { IsString, IsOptional } from 'class-validator';

export class CreateAnimalDto {
  @IsString()
  especie: string;

  @IsString()
  raza: string;

  @IsString()
  alimentacion: string;

  @IsString()
  cuidados: string;

  @IsString()
  reproduccion: string;

  @IsString()
  observaciones: string;

  @IsOptional()
  @IsString()
  imagen?: string;
}
