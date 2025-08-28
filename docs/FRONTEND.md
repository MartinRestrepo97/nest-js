# Frontend mínimo (Next.js)

Este frontend minimal permite:
- Iniciar sesión contra `POST /auth/login` y guardar `access_token`.
- Consumir un recurso protegido (demo: `GET /fincas`) usando Bearer Token.

## Requisitos
- Node.js 18+.
- Backend NestJS ejecutándose (por defecto en `http://localhost:3000`).

## Instalación y ejecución

```bash
# En el directorio frontend/
npm install

# Copia variables de entorno
env -i bash -c 'set -a; source .env.example 2>/dev/null; set +a' # opcional
# o crea .env y define NEXT_PUBLIC_API_BASE_URL

# Desarrollo
npm run dev
# Construcción y producción
npm run build && npm start
```

## Variables de entorno
- `NEXT_PUBLIC_API_BASE_URL` (requerida): URL base de la API NestJS. Ej: `http://localhost:3000`.
  - Si el backend cambia de puerto (p. ej., 3002), actualiza este valor en `frontend/.env`.

## Estructura
- `app/page.tsx`: Página principal con login y listado de recursos.
- `components/LoginForm.tsx`: Formulario de login.
- `components/ResourceList.tsx`: Lista un recurso protegido (`/fincas`).
- `lib/api.ts`: Helper de fetch con base URL.

## Flujo de autenticación
1. Enviar `POST /auth/login` con body `{ email, password }`.
2. Si el backend responde `{ access_token }`, el frontend lo guarda en `localStorage`.
3. Las peticiones subsecuentes incluyen `Authorization: Bearer <token>`.

## Ajustes sugeridos
- Cambiar el recurso demo (`/fincas`) por el que prefieras (`/animales`, `/agricultores`, etc.).
- Añadir creación/edición de recursos con formularios simples.
- Manejo de refresh tokens si se agrega en el backend.

## Uso con Swagger
- Puedes probar las rutas desde Swagger UI en `http://localhost:3000/api`.
- Copia el token obtenido en `/auth/login` y pruébalo en el frontend (o viceversa).

## Nota sobre AdminJS (panel de administración)
- Ruta: `http://localhost:3000/admin` (requiere Node 20+ para estar disponible).
- Acceso según entorno del backend:
  - Desarrollo (por defecto, `NODE_ENV` distinto a `production`): acceso ABIERTO.
  - Producción (`NODE_ENV=production`): requiere `Authorization: Bearer <token>`.
