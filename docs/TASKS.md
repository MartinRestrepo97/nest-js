# 📝 TASKS.md

## Cambios realizados

- ✅ Implementadas entidades principales y sus relaciones muchos a muchos con TypeORM.
- ✅ Documentación `.md` para cada archivo principal explicando funciones y procesos.
- ✅ Implementada autenticación JWT (módulo, servicio, controlador, estrategia, guard).
- ✅ Registro de usuarios con hash de contraseña.
- ✅ Ejemplo de protección de rutas con JWT en fincas.
- ✅ Protección de rutas con JWT en auth.controller implementada.
- ✅ Rutas de importación corregidas y relaciones inversas agregadas.
- ✅ Integración de Swagger para documentación automática de la API.
- ✅ Refuerzo de tipos en auth.controller.ts para mayor seguridad.
- ✅ Mejoras y corrección de validaciones en DTOs de usuario (CreateUserDto).
- ✅ Mensajes de error personalizados en login de auth.controller.
- ✅ Pruebas unitarias básicas para login en auth.controller.
- ✅ Prueba e2e básica para login en auth.controller.
- ✅ Protección de rutas adicionales con JWT en fincas.controller.
- ✅ Corrección de validaciones inseguras en DTOs de usuario (UpdateUserDto).
- ✅ Revisión y ajuste de configuración de TypeScript para detección de todos los archivos.
- ✅ Verificación de integridad referencial en relaciones y migraciones.
- ✅ Corrección de advertencias de formato en importaciones y decoradores.
- ✅ Integración de class-validator en entidades principales y documentación actualizada.
- ✅ Validaciones seguras en DTOs y entidades usando class-validator.
 - ✅ Sección de "Panel de administración" añadida en `README.md` con opciones e instrucciones de alto nivel.
 - ✅ Creado `docs/ADMIN_PANEL.md` con guía de integración de AdminJS.
 - ✅ Frontend mínimo (Next.js/React) creado en `frontend/` con login JWT y listado de `fincas`.
 - ✅ Documentación del frontend creada en `docs/FRONTEND.md`.

**Verificado:** Todos los cambios marcados como cumplidos han sido revisados y están correctamente implementados. La documentación y el código reflejan las mejores prácticas actuales.

## Cambios pendientes

- ⏳ Proteger más rutas con JWT según necesidades del negocio.
  - Recomendación: Identificar rutas sensibles en cada módulo y aplicar el guard de JWT.
  - Documentar cada protección en los archivos `.md` correspondientes.
  - Realizar pruebas unitarias y e2e para cada ruta protegida.

- ⏳ Integración del panel de administración (AdminJS):
  - Instalar y configurar `adminjs`, `@adminjs/nestjs`, `@adminjs/typeorm`, `@adminjs/express`, `express-formidable`.
  - Registrar adapter TypeORM y recursos: `User`, `Agricultor`, `Animal`, `Finca`, `Preparado`, `Vegetal`.
  - Montar en `/admin` y proteger con JWT/roles (no exponer público).
  - Definir permisos por rol (solo admins con CRUD completo).
  - Añadir pruebas e2e básicas para acceso denegado/permitido a `/admin`.
  - Documentar variables de entorno y flujo de login en `docs/ADMIN_PANEL.md`.
  - Usar Swagger UI disponible en `/api` para probar requests del panel (auth y recursos) de forma manual.


- ⏳ Seguridad y configuración:
  - Mover `JWT_SECRET` a variables de entorno y usar `@nestjs/config`.
  - Plan de migración a DB persistente (Postgres/MySQL/SQLite file) y desactivar `synchronize` en prod.
  - Completar DTOs y esquemas Swagger con ejemplos por módulo.


## Errores detectados

- ❌ (Sin errores críticos actuales)
  - Continuar monitoreando validaciones y seguridad en DTOs y entidades.
  - Revisar posibles edge cases en validaciones y migraciones.

## Leyenda
- ✅ Cumplido: Tareas verificadas y finalizadas.
- ⏳ Pendiente: Tareas en proceso o por ejecutar.
- ❌ Error por corregir: Problemas detectados que requieren atención.

---

Actualiza este archivo conforme avances en el proyecto. Revisa y documenta cada cambio para mantener la trazabilidad y calidad del desarrollo.
