<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Descripción

Proyecto NestJS (TypeScript) para el dominio AMCA (Apollo al Mercado Campesino Agrícola) API modular con autenticación JWT, documentación Swagger y entidades base (Agricultores, Animales, Fincas, Preparados, Vegetales y Usuarios) mapeadas con TypeORM. La configuración de base de datos se gestiona por variables de entorno (valores por defecto apuntan a SQLite en memoria para desarrollo). Incluye panel de administración con AdminJS en `/admin` protegido con JWT.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

### Swagger y URLs

- App: http://localhost:3000
- Swagger UI: http://localhost:3000/api
- Puerto configurable por variable de entorno `PORT` (por defecto 3000)
- AdminJS: http://localhost:3000/admin (protegido con JWT Bearer)

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

---

## Arquitectura del proyecto

- __Framework__: NestJS 11 (`@nestjs/*`).
- **Punto de entrada**: `src/main.ts`.
  - Habilita CORS global.
  - Aplica `ValidationPipe` global (whitelist, forbidNonWhitelisted, transform).
  - Configura Swagger en `/api` con Bearer Auth.
  - Registra y monta AdminJS en `/admin` con middleware que valida JWT (`Authorization: Bearer <token>`).
  - Reintenta el arranque en el siguiente puerto si el actual está en uso (maneja `EADDRINUSE`).
- **Módulo raíz**: `src/app.module.ts`.
  - Configuración de TypeORM vía `ConfigModule` y variables `DB_*` (`TypeOrmModule.forRootAsync`).
  - Entidades: `User`, `Animal`, `Finca`, `Vegetal`, `Preparado`, `Agricultor`.
  - Importa `AuthModule` y `VegetalesModule`.
  - Controladores: `AppController`, `UsersController`.
- **Swagger**: habilitado en `/api` con Bearer Auth.

### Flujo de arranque (`src/main.ts`)
1. Polyfill de `globalThis.crypto` si es necesario.
2. Import diferido de `AppModule`.
3. `enableCors`, `useGlobalPipes(ValidationPipe)`.
4. Configuración y publicación de Swagger en `/api`.
5. Registro de AdminJS (adapter TypeORM) y middleware JWT para `/admin`.
6. Intento de `app.listen(PORT)` con reintento automático si el puerto está ocupado.

## Persistencia y TypeORM

- Configuración en `AppModule` vía `TypeOrmModule.forRootAsync` usando `@nestjs/config`.
- Variables de entorno que afectan la conexión:
  - `DB_TYPE` (sqlite|postgres|mysql|mariadb) — por defecto `sqlite`.
  - `DB_DATABASE` — por defecto `:memory:` en desarrollo.
  - `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD` (según motor).
  - `DB_DROP_SCHEMA` — por defecto `true` en dev.
  - `DB_SYNCHRONIZE` — por defecto `true` en dev.
  - `DB_LOGGING` — por defecto `false`.
- Modo desarrollo: __no__ requiere DB externa. Los datos se pierden al reiniciar (in-memory).
- Producción: usar DB persistente y desactivar `DB_DROP_SCHEMA`/`DB_SYNCHRONIZE`.

## Autenticación (JWT)

- Módulo: `src/auth/` (`AuthModule`, `AuthService`, `JwtStrategy`, `AuthController`).
- Secret JWT: usar variable `JWT_SECRET`. En `src/main.ts` se usa `process.env.JWT_SECRET || 'your_jwt_secret'` para proteger `/admin` (solo DEV debe usar el fallback).
- Endpoints:
  - `POST /auth/login` → retorna `{ access_token }` si credenciales válidas.
  - `GET /auth/profile` (protegido) → requiere `Authorization: Bearer <token>`.

## API principal (endpoints)

- __Auth__ (`src/auth/auth.controller.ts`)
  - `POST /auth/login` → `{ access_token } | { error }`.
  - `GET /auth/profile` → requiere Bearer token.
- __Users__ (`src/users/users.controller.ts`) — almacenamiento en memoria (demo)
  - `GET /users`
  - `GET /users/:id` (lanza `ForbiddenException` si `id === '1'` y `NotFoundException` si no existe)
  - `POST /users`
  - `PUT /users/:id` (valida email simple; lanza `UnprocessableEntityException`)
  - `DELETE /users/:id`
- __Vegetales__ (`src/vegetales/vegetales.controller.ts`) — CRUD con TypeORM
  - `GET /vegetales`
  - `GET /vegetales/:id`
  - `POST /vegetales`
  - `PUT /vegetales/:id`
  - `DELETE /vegetales/:id`

Explora y prueba todos los endpoints desde Swagger en `/api`.

## Cómo ejecutar (resumen)

1. __Configurar variables de entorno__
   - Copia el archivo de ejemplo y ajusta valores si es necesario:
   ```bash
   cp .env.example .env
   ```
2. __Instalar dependencias__
   ```bash
   npm install
   ```
3. __Desarrollo (hot-reload)__
   ```bash
   npm run start:dev
   ```
4. __Abrir Swagger__
   - http://localhost:3000/api
5. __Autenticación__
   - `POST /auth/login` con `{ email, password }` (según `AuthService.validateUser`).
   - Usa el token en `Authorize` (Swagger) para rutas protegidas.

## Variables de entorno

- `PORT` (opcional): puerto del servidor (default 3000).
- `JWT_SECRET`: secreto para JWT (evitar fallback en producción).
- `DB_TYPE`, `DB_DATABASE`, `DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`, `DB_DROP_SCHEMA`, `DB_SYNCHRONIZE`, `DB_LOGGING`.
- Usa `/.env.example` como plantilla.

## Panel de administración (AdminJS)

- Integrado y montado en `/admin` (ver `src/main.ts`).
- Protegido con JWT Bearer (usa `JWT_SECRET`).
- Recursos expuestos: `User`, `Agricultor`, `Animal`, `Finca`, `Preparado`, `Vegetal`.
- Alternativas:
  - Usar Swagger UI (en `/api`) para probar requests.
  - Crear un front minimal (Next.js/React) consumiendo la API.

Pasos de alto nivel (AdminJS):
1. Instalar dependencias y adapter TypeORM.
2. Declarar recursos (entities) y branding básico.
3. Proteger la ruta con guard (JWT/roles) y, si se requiere, sesión.
4. Desplegar y validar permisos por rol.

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:
```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Este proyecto se distribuye como "UNLICENSED" (uso interno). Ajustar según necesidades del producto.

## Actualización: Migración de entidades y estructura AMCA

Se han creado los siguientes módulos y entidades basados en el modelo de datos del proyecto AMCA:

- **Agricultores**: Entidad `Agricultor` en `src/agricultores/agricultor.entity.ts`
- **Animales**: Entidad `Animal` en `src/animales/animal.entity.ts`
- **Fincas**: Entidad `Finca` en `src/fincas/finca.entity.ts`
- **Preparados**: Entidad `Preparado` en `src/preparados/preparado.entity.ts`
- **Vegetales**: Entidad `Vegetal` en `src/vegetales/vegetal.entity.ts`
- **Usuarios**: Entidad `User` en `src/users/user.entity.ts`

Cada entidad corresponde a una tabla en la base de datos y está implementada usando TypeORM. Se recomienda crear los módulos, servicios, controladores y DTOs para cada entidad siguiendo la estructura modular de NestJS.

### Ejemplo de entidad
```typescript
@Entity('agricultores')
export class Agricultor {
  @PrimaryGeneratedColumn()
  id: number;
  @Column()
  nombres: string;
  @Column()
  apellidos: string;
  @Column()
  telefono: string;
  @Column()
  imagen: string;
  @Column()
  documento: string;
  @CreateDateColumn()
  created_at: Date;
  @UpdateDateColumn()
  updated_at: Date;
}
```

### Siguientes pasos recomendados
- Implementar relaciones muchos a muchos usando decoradores `@ManyToMany` y `@JoinTable`.
- Crear DTOs para validación y transferencia de datos.
- Implementar servicios y controladores para operaciones CRUD.
- Integrar autenticación con JWT y Passport.
- Documentar la API con Swagger.

Para más detalles, consulta el archivo `modelo.md` y la documentación oficial de NestJS y TypeORM.

### Estado actual y próximos pasos

- __Actual__: entidades mapeadas y DB en memoria; `UsersController` trabaja en memoria (sin repositorio). Autenticación JWT operativa con secret en código.
- __Pendientes__:
  - Conectar servicios y repositorios TypeORM para CRUD real de cada entidad.
  - Sustituir SQLite en memoria por DB persistente y migraciones.
  - Mover secretos a variables de entorno y usar `@nestjs/config`.
  - Ampliar validaciones con `class-validator` y DTOs en `src/**/dto/`.
  - Completar documentación Swagger con DTOs y ejemplos.

## Para ver archivos Ocultos en Macbook
Cmd + Shift + .