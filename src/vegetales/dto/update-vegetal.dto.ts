import { PartialType } from '@nestjs/mapped-types';
import { CreateVegetalDto } from './create-vegetal.dto';

export class UpdateVegetalDto extends PartialType(CreateVegetalDto) {}
