# create-user.dto.ts

DTO para la creación de usuarios. Utiliza class-validator para validar los datos recibidos.

## Funciones y procesos
- Valida los campos requeridos para crear un usuario.
- Utiliza decoradores como @IsString, @IsEmail y @IsOptional.

## Mejoras futuras
- Ajustar validaciones según reglas de negocio.
- Hash de contraseñas antes de guardar.
