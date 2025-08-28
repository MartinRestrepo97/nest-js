import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
} from 'typeorm';
import { IsInt, Length, IsString, IsDate, IsOptional } from 'class-validator';
import { Agricultor } from '../agricultores/agricultor.entity';

@Entity('vegetales')
export class Vegetal {
  @PrimaryGeneratedColumn()
  @IsInt()
  id: number;

  @Column()
  @IsString()
  @Length(3, 50)
  especie: string;

  @Column()
  @IsString()
  @Length(3, 100)
  cultivo: string;

  @Column()
  @IsString()
  @Length(0, 200)
  observaciones: string;

  @Column()
  @IsString()
  @IsOptional()
  imagen: string;

  @CreateDateColumn()
  @IsDate()
  created_at: Date;

  @UpdateDateColumn()
  @IsDate()
  updated_at: Date;

  // Relación inversa con Agricultor
  @ManyToMany(() => Agricultor, (agricultor) => agricultor.vegetales)
  agricultores: Agricultor[];
}
