# vegetal.entity.ts

Define la entidad Vegetal para la base de datos usando TypeORM y class-validator. Representa la tabla `vegetales` y sus campos principales.

## Funciones y procesos
- Define los campos: id, especie, cultivo, observaciones, imagen, created_at, updated_at.
- Utiliza decoradores de TypeORM para mapear la entidad.
- Utiliza decoradores de class-validator para validar los datos:
  - @IsInt() para id
  - @IsString() y @Length() para especie, cultivo, observaciones
  - @IsOptional() para imagen
  - @IsDate() para created_at y updated_at

## Mejoras futuras
- Relación inversa con Agricultor implementada.
- Mejorar manejo de errores y respuestas.
