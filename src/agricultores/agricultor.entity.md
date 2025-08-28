# agricultor.entity.ts

Define la entidad Agricultor para la base de datos usando TypeORM y class-validator. Representa la tabla `agricultores` y sus campos principales.

## Funciones y procesos
- Define los campos: id, nombres, apellidos, telefono, imagen, documento, created_at, updated_at.
- Utiliza decoradores de TypeORM para mapear la entidad.
- Utiliza decoradores de class-validator para validar los datos:
  - @IsInt() para id
  - @IsString() y @Length() para nombres, apellidos, telefono, documento
  - @IsOptional() para imagen
  - @IsDate() para created_at y updated_at

## Mejoras futuras
- Relaciones muchos a muchos implementadas con animales, fincas, preparados y vegetales.
- Mejorar manejo de errores y respuestas.
