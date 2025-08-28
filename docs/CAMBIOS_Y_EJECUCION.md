# Cambios realizados y cómo ejecutar el proyecto

Este documento resume los cambios recientes y explica cómo ejecutar el backend (NestJS) y el frontend (Next.js), además de cómo probar la API con Swagger.

## Cambios principales

- Frontend mínimo creado en `frontend/` (Next.js/React):
  - `app/page.tsx`: Login y lista de recursos protegidos (demo: `GET /fincas`).
  - `components/LoginForm.tsx`: `POST /auth/login` y persistencia de `access_token` en `localStorage`.
  - `components/ResourceList.tsx`: Llama a `/fincas` con `Authorization: Bearer <token>`.
  - `components/CreateFincaForm.tsx`: Formulario para crear fincas (POST `/fincas`) y refrescar el listado.
  - `lib/api.ts`: Helper `apiFetch()` con `NEXT_PUBLIC_API_BASE_URL`.
  - `package.json`: `dev` en puerto 3001 para no colisionar con el backend.
  - `tsconfig.json`: Alias `@/*` para imports.
  - `.env.example`: variable `NEXT_PUBLIC_API_BASE_URL`.
- Documentación añadida/actualizada:
  - `docs/FRONTEND.md`: guía del frontend (setup, variables, scripts).
  - `docs/TASKS.md`: tareas de Swagger y frontend añadidas y marcadas como completas.
- Backend actualizado en `src/main.ts`:
  - Swagger UI expuesto en `/api` con `@nestjs/swagger`.
  - Integración de AdminJS condicionada por versión de Node:
    - En Node 20+ se monta `/admin` (con protección JWT).
    - En Node < 20 se registra una advertencia y no se monta `/admin` (evita errores ESM).
  - Seed automático: inserta 2 fincas demo si la tabla está vacía al iniciar.

## Requisitos

- Node.js 18+ para backend y frontend.
  - Recomendado: Node 20+ si se desea habilitar AdminJS en `/admin`.
- npm 9+.

## Variables de entorno

- Frontend (`frontend/.env`):
  - `NEXT_PUBLIC_API_BASE_URL` (por defecto `http://localhost:3000`).
- Backend: por defecto usa SQLite en memoria (`:memory:`) vía `@nestjs/config` en `src/app.module.ts`. No requiere `.env` para correr en desarrollo.

## Ejecutar el backend (NestJS)

1) Instalar dependencias (ya instaladas si seguiste el flujo previo):
```bash
npm install
```

2) Levantar en desarrollo (puerto 3000):
```bash
npm run start:dev
```

3) Probar API con Swagger:
- Abrir: http://localhost:3000/api
- Endpoints clave:
  - `POST /users` (opcional para crear usuario)
  - `POST /auth/login` (devuelve `{ access_token }` o `{ error }`)
  - `GET /fincas` (protegido con JWT; usar botón "Authorize" con `Bearer <token>`) 

Nota sobre seed: En el primer arranque, si no hay registros en `finca`, se insertan automáticamente:
- "Finca El Roble" (Antioquia)
- "Finca La Esperanza" (Cundinamarca)
Verás el log: `Seed: Fincas demo insertadas`.

4) AdminJS (opcional):
- Requiere Node 20+ para montarse en `/admin`.
- Si estás en Node 18, verás una advertencia en logs y no se montará.
- Con Node 20+, `/admin` queda protegido por JWT (necesitas enviar `Authorization: Bearer <token>`).

Acceso en desarrollo vs producción:
- Desarrollo (por defecto `NODE_ENV` distinto a `production`): `/admin` queda ABIERTO para facilitar pruebas.
- Producción (`NODE_ENV=production`): `/admin` requiere JWT.

Scripts útiles y ejemplos:
```bash
# Desarrollo (abierto)
npm run start:dev

# Producción (protegido con JWT)
npm run start:dev:prod   # watch con NODE_ENV=production

# Producción real desde build (sin watch)
npm run build && npm run start:prod:env
```

## Ejecutar el frontend (Next.js)

1) Preparar variables (opcional si usas valores por defecto):
```bash
cp frontend/.env.example frontend/.env
# Ajusta NEXT_PUBLIC_API_BASE_URL si tu backend no corre en 3000
```

2) Instalar dependencias:
```bash
cd frontend
npm install
```

3) Ejecutar en desarrollo (puerto 3001):
```bash
npm run dev
# Abre http://localhost:3001
```

4) Flujo de prueba en el frontend:
- Inicia sesión con un usuario válido (`POST /users` y luego `POST /auth/login` si hace falta crearlo).
- Si el login es exitoso, verás:
  - Formulario "Crear finca (demo)" para enviar `POST /fincas`.
  - Listado de `fincas` que se refresca automáticamente tras crear una nueva.
  - El token se guarda en `localStorage`.

## Notas técnicas

- `src/fincas/fincas.controller.ts` protege `GET /fincas` con `JwtAuthGuard`.
- `src/auth/auth.controller.ts` define `POST /auth/login` → `{ access_token } | { error }`.
- `src/app.module.ts` configura TypeORM con SQLite en memoria por defecto, `synchronize: true` en dev.
- `src/main.ts` aplica `ValidationPipe` global y CORS abierto (orígenes dinámicos) para facilitar el desarrollo con Next.js.

## Problemas comunes

- Conflictos de ESLint en frontend: se fijó `eslint@^8.57.0` para ser compatible con `eslint-config-next@14`.
- Error AdminJS con Node < 20: se evita montando `/admin` solo con Node 20+.

## Enlaces útiles

- Swagger UI (API): http://localhost:3000/api
- Frontend: http://localhost:3001
- AdminJS (Node 20+): http://localhost:3000/admin
