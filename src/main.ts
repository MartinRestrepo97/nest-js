import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe, Logger } from '@nestjs/common';
import { webcrypto as nodeWebCrypto } from 'node:crypto';
// AdminJS imports convertidos a dynamic import para compatibilidad ESM/CJS
import type { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';
// Entities to expose in AdminJS
import { User } from './users/user.entity';
import { Agricultor } from './agricultores/agricultor.entity';
import { Animal } from './animales/animal.entity';
import { Finca } from './fincas/finca.entity';
import { Preparado } from './preparados/preparado.entity';
import { Vegetal } from './vegetales/vegetal.entity';
import { DataSource } from 'typeorm';

// Type guard to safely check NodeJS ErrnoException-like errors
function isErrnoException(e: unknown): e is NodeJS.ErrnoException {
  return typeof e === 'object' && e !== null && 'code' in e;
}

async function bootstrap() {
  // Polyfill para Node < 20 si crypto no está definido sin usar `any`
  const g = globalThis as typeof globalThis & { crypto?: Crypto };
  if (!g.crypto && nodeWebCrypto) {
    g.crypto = nodeWebCrypto as unknown as Crypto;
  }
  // Importar AppModule después del polyfill para evitar errores en libs que usan global crypto
  const mod = (await import(
    './app.module.js'
  )) as typeof import('./app.module');
  const { AppModule } = mod;
  const app = await NestFactory.create(AppModule);
  // CORS global
  app.enableCors({ origin: true, credentials: true });
  // Validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      // Transformación automática usando class-transformer
      transform: true,
    }),
  );
  // Configuración Swagger
  const config = new DocumentBuilder()
    .setTitle('API NestJS Agro')
    .setDescription('Documentación automática de la API Agro')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Seed de datos (mínimo): fincas demo si la tabla está vacía
  try {
    const dataSource = app.get(DataSource);
    const fincaRepo = dataSource.getRepository(Finca);
    const count = await fincaRepo.count();
    if (count === 0) {
      await fincaRepo.save([
        {
          nombre: 'Finca El Roble',
          ubicacion: 'Antioquia',
          propietario: 'Juan Pérez',
          imagen: 'https://picsum.photos/seed/finca1/600/400',
        },
        {
          nombre: 'Finca La Esperanza',
          ubicacion: 'Cundinamarca',
          propietario: 'María Gómez',
          imagen: 'https://picsum.photos/seed/finca2/600/400',
        },
      ]);
      new Logger('Seed').log('Fincas demo insertadas');
    }
  } catch (e) {
    new Logger('Seed').warn('No se pudo ejecutar el seed de fincas');
  }

  // AdminJS setup (mounted at /admin) - opcional si Node < 20
  const nodeMajor = Number(process.versions.node.split('.')[0]);
  if (nodeMajor >= 20) {
    try {
      const { default: AdminJS } = await import('adminjs');
      const { Database: AdminJsTypeormDatabase, Resource: AdminJsTypeormResource } =
        await import('@adminjs/typeorm');
      const AdminJSExpress = (await import('@adminjs/express')).default as any;
      AdminJS.registerAdapter({
        Resource: AdminJsTypeormResource as any,
        Database: AdminJsTypeormDatabase as any,
      });
      const admin = new AdminJS({
        rootPath: '/admin',
        resources: [User, Agricultor, Animal, Finca, Preparado, Vegetal],
        branding: { companyName: 'AMCA' },
      });
      // JWT protection middleware for /admin
      const jwtSecret = process.env.JWT_SECRET || 'your_jwt_secret';
      const adminAuth = (req: Request, res: Response, next: NextFunction) => {
        const auth = req.headers.authorization;
        if (!auth || !auth.startsWith('Bearer ')) {
          return res
            .status(401)
            .json({ statusCode: 401, message: 'Unauthorized' });
        }
        const token = auth.substring('Bearer '.length);
        try {
          jwt.verify(token, jwtSecret);
          return next();
        } catch {
          return res
            .status(401)
            .json({ statusCode: 401, message: 'Invalid token' });
        }
      };
      const adminRouter = AdminJSExpress.buildRouter(admin);
      // En desarrollo (NODE_ENV !== 'production') dejar /admin abierto para facilitar pruebas
      const isProd = process.env.NODE_ENV === 'production';
      if (isProd) {
        app.use(admin.options.rootPath, adminAuth, adminRouter);
        new Logger('AdminJS').log('Protección JWT habilitada para /admin (producción)');
      } else {
        app.use(admin.options.rootPath, adminRouter);
        new Logger('AdminJS').warn('Acceso abierto a /admin (solo desarrollo). Configure NODE_ENV=production para proteger con JWT.');
      }
    } catch (e) {
      const logger = new Logger('AdminJS');
      logger.warn(
        'AdminJS no fue montado (posible incompatibilidad ESM/import attributes). Sube a Node 20+ para habilitarlo.',
      );
    }
  } else {
    const logger = new Logger('AdminJS');
    logger.warn(
      `Node ${process.versions.node} detectado. AdminJS requiere Node 20+ para algunas características (import attributes). No se montará /admin.`,
    );
  }

  const logger = new Logger('Bootstrap');
  const start = async (port: number): Promise<void> => {
    try {
      await app.listen(port);
      const url = await app.getUrl();
      logger.log(`Aplicación iniciada en ${url}`);
      logger.log(`Swagger disponible en ${url}/api`);
    } catch (err: unknown) {
      if (isErrnoException(err) && err.code === 'EADDRINUSE') {
        const next = port + 1;
        logger.warn(`Puerto ${port} en uso, reintentando en ${next}...`);
        return start(next);
      }
      throw err;
    }
  };

  const initialPort = Number(process.env.PORT) || 3000;
  await start(initialPort);
}
void bootstrap();
