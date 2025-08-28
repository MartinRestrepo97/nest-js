import { IsString, IsOptional } from 'class-validator';

export class CreateAgricultorDto {
  @IsString()
  nombres: string;

  @IsString()
  apellidos: string;

  @IsString()
  telefono: string;

  @IsOptional()
  @IsString()
  imagen?: string;

  @IsString()
  documento: string;
}
