import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Length, IsDate, IsOptional } from 'class-validator';
import { Animal } from '../animales/animal.entity';
import { Finca } from '../fincas/finca.entity';
import { Preparado } from '../preparados/preparado.entity';
import { Vegetal } from '../vegetales/vegetal.entity';

@Entity('agricultores')
export class Agricultor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @Length(3, 50)
  nombres: string;

  @Column()
  @Length(3, 50)
  apellidos: string;

  @Column()
  @Length(7, 20)
  telefono: string;

  @Column({ nullable: true })
  @IsOptional()
  imagen?: string;

  @Column()
  @Length(5, 20)
  documento: string;

  @CreateDateColumn()
  @IsDate()
  created_at: Date;

  @UpdateDateColumn()
  @IsDate()
  updated_at: Date;

  // Relación muchos a muchos con animales
  @ManyToMany(() => Animal, { cascade: true })
  @JoinTable({ name: 'agricultores_animales' })
  animales: Animal[];

  // Relación muchos a muchos con fincas
  @ManyToMany(() => Finca, { cascade: true })
  @JoinTable({ name: 'agricultores_fincas' })
  fincas: Finca[];

  // Relación muchos a muchos con preparados
  @ManyToMany(() => Preparado, { cascade: true })
  @JoinTable({ name: 'agricultores_preparados' })
  preparados: Preparado[];

  // Relación muchos a muchos con vegetales
  @ManyToMany(() => Vegetal, { cascade: true })
  @JoinTable({ name: 'agricultores_vegetales' })
  vegetales: Vegetal[];
}
