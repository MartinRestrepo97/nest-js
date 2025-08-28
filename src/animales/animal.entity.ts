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

@Entity('animales')
export class Animal {
  @PrimaryGeneratedColumn()
  @IsInt()
  id: number;

  @Column()
  @IsString()
  @Length(3, 50)
  especie: string;

  @Column()
  @IsString()
  @Length(3, 50)
  raza: string;

  @Column()
  @IsString()
  @Length(3, 100)
  alimentacion: string;

  @Column()
  @IsString()
  @Length(3, 100)
  cuidados: string;

  @Column()
  @IsString()
  @Length(3, 100)
  reproduccion: string;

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
  @ManyToMany(() => Agricultor, (agricultor) => agricultor.animales)
  agricultores: Agricultor[];
}
