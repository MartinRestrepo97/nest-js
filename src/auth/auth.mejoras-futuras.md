# Mejoras futuras para autenticación

## auth.module.ts
- Integrar con otros módulos de seguridad.
- Mejorar manejo de expiración y refresco de tokens.

## auth.service.ts
- Mejorar manejo de errores y respuestas.
- Registro de usuario con hash de contraseña implementado.
- Implementar recuperación de contraseña.

## auth.controller.ts
- Mejorar manejo de errores y respuestas.
- Documentar endpoints con Swagger.
- Proteger rutas con JWT.

## jwt.strategy.ts
- Mejorar manejo de expiración y refresco de tokens.
- Integrar roles y permisos en validación.

## jwt-auth.guard.ts
- Personalizar respuestas de error y acceso denegado.
- Usar en todos los controladores que requieran autenticación.
