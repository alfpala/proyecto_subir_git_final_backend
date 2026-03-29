# Backend Marketplace Tech (Node.js + Express + PostgreSQL)

Este backend provee la API RESTful para el marketplace de tecnología. Gestiona autenticación, productos, categorías, carrito, favoritos, órdenes y panel administrativo. Utiliza Node.js, Express, ES Modules y PostgreSQL.

## Estructura de carpetas

```
backend/
  package.json
  src/
    app.js           # Configuración global de Express
    server.js        # Inicio del servidor
    config/
      db.js         # Conexión a PostgreSQL
    controllers/    # Lógica de endpoints
    db/
      schema.sql    # Esquema y datos base
      migrate.js    # Migraciones puntuales
      seed.js       # Datos de ejemplo
    docs/
      swagger.js    # Documentación Swagger
    middleware/     # Middlewares de auth, validación, errores
    models/         # Acceso a datos
    routes/         # Rutas modulares (auth, admin, productos, etc)
    services/       # Lógica de negocio
```

## Instalación y uso

1. Instala dependencias:
   ```bash
   cd backend
   npm install
   ```
2. Crea el archivo `.env` en la raíz de `backend`:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=postgres
   DB_PASSWORD=123456789
   DB_NAME=marketplace_tech
   DB_PORT=5432
   JWT_SECRET=supersecretkey
   ```
3. Crea la base de datos:
   ```sql
   CREATE DATABASE marketplace_tech;
   ```
4. Carga el esquema y datos base:
   ```bash
   psql -U postgres -d marketplace_tech -f src/db/schema.sql
   ```
5. (Opcional) Ejecuta migraciones puntuales:
   ```bash
   node src/db/migrate.js
   ```

## Ejecución

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

- API: http://localhost:3000/api
- Swagger: http://localhost:3000/api-docs
- Frontend público: http://localhost:3000/
- Panel admin: http://localhost:3000/admin/login.html

## Scripts disponibles

| Script            | Descripción                                 |
| ----------------- | ------------------------------------------- |
| npm run dev       | Inicia el backend con nodemon               |
| npm start         | Ejecuta el backend con Node.js              |
| npm run seed      | Ejecuta src/db/seed.js                      |
| npm test          | Corre la suite Jest                         |

## Stack Técnico

- Node.js, Express, ES Modules
- PostgreSQL, pg
- JWT, bcrypt, helmet, cors
- swagger-jsdoc, swagger-ui-express
- Jest, Supertest

## Endpoints principales

- Autenticación: `/api/auth/register`, `/api/auth/login`, `/api/auth/me`
- Productos: `/api/products`, `/api/products/:id`, `/api/products/my/list`
- Categorías: `/api/categories`, `/api/categories/:id`
- Carrito: `/api/cart`, `/api/cart/:id`, `/api/cart/clear`
- Favoritos: `/api/favorites`, `/api/favorites/:productId`
- Órdenes: `/api/orders`, `/api/orders/:id/status`
- Admin: `/api/admin/*` (requiere rol admin)

## Modelo de autenticación

- JWT en header `Authorization: Bearer <token>`
- Usuarios: rol `user` o `admin`
- El panel admin usa `admin_token` y `admin_user` en localStorage

## Base de datos

- Esquema en `src/db/schema.sql`
- Tablas: users, categories, products, cart_items, favorites, orders, order_items
- Relaciones y restricciones documentadas en el SQL

## Documentación y pruebas

- Swagger en `/api-docs`
- Tests en `__tests__/api.test.js` (Jest)

## Usuario administrador inicial

- Email: `admin@admin.com`
- Password: `admin123`

## Notas

- El backend sirve el frontend público y el panel admin como estáticos.
- Las rutas protegidas requieren JWT válido.
- El código está modularizado y documentado.
