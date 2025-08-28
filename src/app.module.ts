import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersController } from './users/users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';
import { Animal } from './animales/animal.entity';
import { Finca } from './fincas/finca.entity';
import { Vegetal } from './vegetales/vegetal.entity';
import { Preparado } from './preparados/preparado.entity';
import { Agricultor } from './agricultores/agricultor.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { VegetalesModule } from './vegetales/vegetales.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: config.get<'sqlite' | 'postgres' | 'mysql' | 'mariadb'>(
          'DB_TYPE',
          'sqlite',
        ) as any,
        database: config.get<string>('DB_DATABASE', ':memory:'),
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT') as any,
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        dropSchema: config.get<boolean>('DB_DROP_SCHEMA') ?? true,
        entities: [User, Animal, Finca, Vegetal, Preparado, Agricultor],
        synchronize: config.get<boolean>('DB_SYNCHRONIZE') ?? true,
        logging: config.get<boolean>('DB_LOGGING') ?? false,
      }),
    }),
    AuthModule,
    VegetalesModule,
  ],
  controllers: [AppController, UsersController],
  providers: [AppService],
})
export class AppModule {}
