import { IsString, IsOptional } from 'class-validator';

export class CreateFincaDto {
  @IsString()
  nombre: string;

  @IsString()
  ubicacion: string;

  @IsString()
  propietario: string;

  @IsOptional()
  @IsString()
  imagen?: string;
}
