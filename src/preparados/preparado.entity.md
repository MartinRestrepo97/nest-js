# preparado.entity.ts

Define la entidad Preparado para la base de datos usando TypeORM y class-validator. Representa la tabla `preparados` y sus campos principales.

## Funciones y procesos
- Define los campos: id, nombre, preparacion, observaciones, imagen, created_at, updated_at.
- Utiliza decoradores de TypeORM para mapear la entidad.
- Utiliza decoradores de class-validator para validar los datos:
  - @IsInt() para id
  - @IsString() y @Length() para nombre, preparacion, observaciones
  - @IsOptional() para imagen
  - @IsDate() para created_at y updated_at

## Mejoras futuras
- Relación inversa con Agricultor implementada.
- Mejorar manejo de errores y respuestas.
