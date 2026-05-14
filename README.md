# REST API con Bun + TypeScript + PostgreSQL

API REST básica construida desde cero para entender los fundamentos de la web y bases de datos.

## Objetivo

Evitar la "magia" de los frameworks. Sin Express, Fastify, NestJS, TypeORM ni Prisma.

## Stack Tecnológico

- **Runtime**: Bun
- **Lenguaje**: TypeScript
- **Base de Datos**: PostgreSQL
- **Arquitectura**: MVC
- **Driver DB**: pg (SQL plano)

## Estructura

```
src/
├── controllers/    # Lógica HTTP
├── db/            # Conexión a PostgreSQL
├── models/        # Queries SQL
├── utils/         # Router manual
└── index.ts       # Entry point
```

## Requisitos

- Bun instalado
- PostgreSQL en ejecución

## Configuración

1. Copiar `.env.example` a `.env` y ajustar las variables:
   ```
   PORT=3000
   DB_HOST=192.168.1.100
   DB_PORT=5432
   DB_USER=admin
   DB_PASSWORD=Inncol26?
   DB_NAME=users_api_db
   ```

2. Instalar dependencias:
   ```bash
   bun install
   ```

3. Crear la tabla (si no existe):
   ```sql
   CREATE TABLE IF NOT EXISTS users (
     id SERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     email VARCHAR(255) NOT NULL UNIQUE,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

## Scripts

```bash
bun run dev      # Iniciar servidor
bun run typecheck  # Verificar tipos
bun run lint     # Verificar código
```

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /users | Listar todos los usuarios |
| GET | /users/:id | Obtener usuario por ID |
| POST | /users | Crear nuevo usuario |
| PUT | /users/:id | Actualizar usuario |
| DELETE | /users/:id | Eliminar usuario |

## Ejemplos

```bash
# Listar usuarios
curl http://localhost:3000/users

# Crear usuario
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'

# Actualizar usuario
curl -X PUT http://localhost:3000/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com"}'

# Eliminar usuario
curl -X DELETE http://localhost:3000/users/1
```