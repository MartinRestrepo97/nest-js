# Documentación del Backend - Proyecto AMCA

## Resumen
Este documento describe la estructura de datos, entidades, relaciones y principales operaciones del backend del proyecto AMCA, actualmente implementado en NestJS con TypeORM. Incluye notas de la migración desde Laravel/MySQL y la estructura sugerida en NestJS siguiendo buenas prácticas modernas.

Nota de estado: la base del backend NestJS está operativa (entidades, módulos y JWT). Persistencia por defecto en SQLite en memoria; planificada migración a base de datos persistente.

---

## Entidades principales

### Agricultor
- **Tabla:** agricultores
- **Campos:**
  - id (PK)
  - nombres
  - apellidos
  - telefono
  - imagen
  - documento
  - created_at
  - updated_at

### Animal
- **Tabla:** animales
- **Campos:**
  - id (PK)
  - especie
  - raza
  - alimentacion
  - cuidados
  - reproduccion
  - observaciones
  - imagen
  - created_at
  - updated_at

### Finca
- **Tabla:** finca
- **Campos:**
  - id (PK)
  - nombre
  - ubicacion
  - propietario
  - imagen
  - created_at
  - updated_at

### Preparado
- **Tabla:** preparados
- **Campos:**
  - id (PK)
  - nombre
  - preparacion
  - observaciones
  - imagen
  - created_at
  - updated_at

### Vegetal
- **Tabla:** vegetales
- **Campos:**
  - id (PK)
  - especie
  - cultivo
  - observaciones
  - imagen
  - created_at
  - updated_at

### Usuario
- **Tabla:** users
- **Campos:**
  - id (PK)
  - name
  - email
  - password
  - email_verified_at
  - remember_token
  - created_at
  - updated_at

---

## Relaciones
- **agricultores_animales:** Relación muchos a muchos entre agricultores y animales.
- **agricultores_fincas:** Relación muchos a muchos entre agricultores y fincas.
- **agricultores_preparados:** Relación muchos a muchos entre agricultores y preparados.
- **agricultores_vegetales:** Relación muchos a muchos entre agricultores y vegetales.

Todas las relaciones están implementadas mediante tablas pivote con claves foráneas y restricciones de integridad referencial.

---

## Operaciones CRUD
- Listado, creación, edición y eliminación de agricultores, animales, fincas, preparados, vegetales y usuarios.
- Ejemplo de controlador (`AgricultoresController`):
  - `index`: Listar todos los agricultores.
  - `guardar`: Crear o editar un agricultor, incluyendo manejo de imágenes.

---

## Migración a NestJS

### 1. Instalación y configuración inicial
- Instalar NestJS CLI: `npm i -g @nestjs/cli`
- Crear proyecto: `nest new amca-api`

### 2. Estructura recomendada
- Módulos por entidad: `agricultores`, `animales`, `fincas`, `preparados`, `vegetales`, `users`
- DTOs para validación y transferencia de datos
- Servicios para lógica de negocio
- Controladores para endpoints REST
- Uso de TypeORM para persistencia y relaciones

### 3. Ejemplo de entidad en NestJS (TypeORM)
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

### 4. Relaciones en TypeORM
- Usar decoradores `@ManyToMany`, `@JoinTable` para tablas pivote.

### 5. Seguridad y autenticación
- Usar Passport y JWT para autenticación.
- Hash de contraseñas con Bcrypt.

### 6. Documentación automática
- Integrar Swagger para documentar la API.

---

## Referencias
- [NestJS Docs](https://docs.nestjs.com/)
- [TypeORM Docs](https://typeorm.io/)
- [Swagger NestJS](https://docs.nestjs.com/openapi/introduction)

---

## Notas
- Adaptar los nombres de campos y relaciones según necesidades del dominio.
- Migrar datos y lógica de negocio progresivamente.
- Mantener buenas prácticas de modularidad y validación.

---

**Última actualización:** 15 de agosto de 2025
