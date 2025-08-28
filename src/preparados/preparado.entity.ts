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

@Entity('preparados')
export class Preparado {
  @PrimaryGeneratedColumn()
  @IsInt()
  id: number;

  @Column()
  @IsString()
  @Length(3, 50)
  nombre: string;

  @Column()
  @IsString()
  @Length(3, 200)
  preparacion: string;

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
  @ManyToMany(() => Agricultor, (agricultor) => agricultor.preparados)
  agricultores: Agricultor[];
}
