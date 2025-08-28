# finca.entity.ts

Define la entidad Finca para la base de datos usando TypeORM y class-validator. Representa la tabla `finca` y sus campos principales.

## Funciones y procesos
- Define los campos: id, nombre, ubicacion, propietario, imagen, created_at, updated_at.
- Utiliza decoradores de TypeORM para mapear la entidad.
- Utiliza decoradores de class-validator para validar los datos:
  - @IsInt() para id
  - @IsString() y @Length() para nombre, ubicacion, propietario
  - @IsOptional() para imagen
  - @IsDate() para created_at y updated_at

## Mejoras futuras
- Relación inversa con Agricultor implementada.
- Mejorar manejo de errores y respuestas.
