import { PartialType } from '@nestjs/mapped-types';
import { CreatePreparadoDto } from './create-preparado.dto';

export class UpdatePreparadoDto extends PartialType(CreatePreparadoDto) {}
