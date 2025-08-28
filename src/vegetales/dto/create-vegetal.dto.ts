import { IsString, IsOptional } from 'class-validator';

export class CreateVegetalDto {
  @IsString()
  especie: string;

  @IsString()
  cultivo: string;

  @IsString()
  observaciones: string;

  @IsOptional()
  @IsString()
  imagen?: string;
}
