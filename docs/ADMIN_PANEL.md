# Panel de administración (AdminJS)

Esta guía explica cómo integrar un panel de administración tipo "cpanel" usando AdminJS en este proyecto NestJS, para gestionar entidades (Users, Agricultores, Animales, Fincas, Preparados, Vegetales) mediante una UI CRUD.

---

## Requisitos
- NestJS 10/11
- TypeORM
- Entidades ya registradas en `TypeOrmModule.forRoot` y/o módulos correspondientes

## Instalación

```bash
npm i adminjs @adminjs/nestjs @adminjs/typeorm express-formidable @adminjs/express
```

Notas:
- `@adminjs/typeorm` expone las entidades como recursos.
- `@adminjs/express` y `express-formidable` facilitan el mounting en Express (Nest usa Express por defecto).

## Estructura sugerida
- Ruta del panel: `/admin` (protegida por JWT y/o roles).
- Branding básico con el nombre del proyecto.
- Recursos: `User`, `Agricultor`, `Animal`, `Finca`, `Preparado`, `Vegetal`.

## Pasos de integración (alto nivel)
1. Crear un módulo `AdminModule` que inicialice AdminJS con adapter TypeORM.
2. Registrar recursos (entities) y opciones (propiedades visibles, acciones permitidas, labels).
3. Montar el panel en `/admin` usando `AdminJSExpress.buildRouter` y conectarlo al `INestApplication` en `main.ts` o dentro del módulo.
4. Proteger la ruta con guard JWT/roles y/o sesión con cookie.
5. Probar CRUD desde la UI y ajustar permisos.

## Variables de entorno
- `JWT_SECRET`: secreto para JWT (útil para proteger `/admin`).
- Opcional: `ADMIN_EMAIL`, `ADMIN_PASSWORD` si se implementa login nativo al panel.

## Ejemplo de configuración mínima (resumen)

- Registrar adapter:
```ts
import AdminJS from 'adminjs';
import * as AdminJSTypeorm from '@adminjs/typeorm';
AdminJS.registerAdapter({ Resource: AdminJSTypeorm.Resource, Database: AdminJSTypeorm.Database });
```

- Definir recursos:
```ts
const admin = new AdminJS({
  resources: [User, Agricultor, Animal, Finca, Preparado, Vegetal],
  rootPath: '/admin',
  branding: { companyName: 'AMCA' },
});
```

- Montaje con Express (Nest):
```ts
import * as AdminJSExpress from '@adminjs/express';
const router = AdminJSExpress.buildRouter(admin);
app.use(admin.options.rootPath, router);
```

- Protección con JWT/roles (idea):
```ts
// Use guards/middlewares para verificar Authorization: Bearer <token>
// o implemente sesión con cookie segura en el router de AdminJS.
```

## Consideraciones de seguridad
- No exponer `/admin` sin protección.
- Aplicar permisos por rol: lectura para usuarios básicos, CRUD solo para administradores.
- Auditar acciones sensibles (creación/eliminación masiva).

## Alternativas
- Usar únicamente Swagger UI (`/api`) para probar requests (no es un panel de gestión).
- Construir un front minimal con Next.js/React consumiendo la API.

## Roadmap sugerido
- Fase 1: Panel CRUD básico con protección JWT + roles.
- Fase 2: Campos personalizados, validaciones UI, filtros y dashboards.
- Fase 3: Auditoría, logs y multi-idioma.

## Troubleshooting
- Si las entidades no aparecen como recursos, verifique el registro del adapter y que las entidades estén importadas.
- Si el panel no carga estáticos, confirme que Express está en uso (no Fastify) o agregue el plugin correspondiente.
