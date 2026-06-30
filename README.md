# password-hash-demo

Demo educativa full stack para explicar como funciona hash de contrasenas con Argon2id, ahora con persistencia real en PostgreSQL.

## Que demuestra

- Nunca se guarda contrasena en texto plano.
- Argon2id genera hash irreversible con salt incluido.
- Registro guarda solo `username`, `hash`, `algorithm` y `createdAt`.
- Login verifica con funcion oficial del algoritmo, no con comparacion manual.
- Usuarios persisten en PostgreSQL usando Drizzle ORM.

## Herramientas agregadas

- Backend: Node.js, Express, TypeScript, Zod, Argon2id
- Persistencia: PostgreSQL, `pg`, Drizzle ORM, Drizzle Kit
- Frontend: React, TypeScript, Vite, Tailwind CSS
- Infra: Docker, Docker Compose, Makefile

## Variables de entorno

Copia `.env.example` a `.env` y ajusta valores si hace falta.

Variables principales:

- `PORT`
- `FRONTEND_ORIGIN`
- `DATABASE_URL`
- `DOCKER_DATABASE_URL`
- `VITE_API_URL`
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`

## Comandos utiles

Con `make`:

```bash
make install
make up
make db-migrate
make db-seed
make lint
make test
make db-push
make build
make down
```

Sin `make`:

```bash
cd backend
pnpm install
pnpm run db:migrate
pnpm run db:seed
pnpm run lint
pnpm run test
pnpm run dev
```

```bash
cd frontend
pnpm install
pnpm run dev
```

## Ejecutar con Docker

```bash
docker compose up --build
```

Backend: `http://localhost:3000`

Frontend: `http://localhost:5173`

PostgreSQL: `localhost:5432`

Para detener:

```bash
docker compose down
```

## Estructura

```txt
password-hash-demo/
  backend/
    drizzle.config.ts
    src/
      infrastructure/
        db/
        store/
  frontend/
  docker-compose.yml
  Makefile
  README.md
```

## Flujo de base de datos

```bash
cd backend
pnpm run db:generate
pnpm run db:migrate
pnpm run db:seed
```

`db:migrate` aplica migraciones versionadas.

`db:seed` crea o actualiza usuarios demo.

## Endpoints

### POST /api/register

```json
{
  "username": "eduardo",
  "password": "MiClave123"
}
```

Respuesta:

```json
{
  "message": "Usuario registrado correctamente",
  "data": {
    "username": "eduardo",
    "algorithm": "argon2id",
    "hash": "$argon2id$..."
  }
}
```

### POST /api/login

```json
{
  "username": "eduardo",
  "password": "MiClave123"
}
```

Respuesta correcta:

```json
{
  "success": true,
  "message": "Acceso concedido"
}
```

### GET /api/users

Devuelve lista educativa de usuarios con hash almacenado y fecha de creacion.

## Nota de seguridad

Demo sigue enfocada en hashing de contrasenas. Aun no implementa sesiones, refresh tokens, autorizacion ni gestion de usuarios real. Objetivo sigue siendo mostrar claro flujo `password -> hash -> verify`, pero ahora con capa de persistencia real.
