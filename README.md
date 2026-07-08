# API REST de productos

Proyecto final basado en la pre-entrega CLI. Ahora funciona como servidor con Express, arquitectura por capas, Firebase Firestore y autenticacion con JWT.

## Instalacion

```bash
npm install
```

Crear un archivo `.env` tomando como ejemplo `.env.example` y completar los datos de Firebase.

## Ejecutar

```bash
npm run start
```

Servidor local:

```txt
http://localhost:3000
```

## Rutas

### Login

```http
POST /auth/login
```

Body:

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

La respuesta devuelve un token. Para crear o eliminar productos hay que enviarlo en Postman en:

```txt
Authorization: Bearer TU_TOKEN
```

### Productos

```http
GET /api/products
GET /api/products/:id
POST /api/products/create
DELETE /api/products/:id
```

Body para crear:

```json
{
  "title": "Camiseta TechLab",
  "price": 350,
  "category": "Ropa",
  "description": "Producto creado desde la API REST",
  "image": "https://example.com/camiseta.jpg"
}
```

## Estructura

```txt
src/
  controllers/
  data/
  middlewares/
  models/
  routes/
  services/
  utils/
```

## Deploy

El proyecto incluye `vercel.json`. Para desplegar en Vercel hay que subirlo a GitHub, importar el repositorio en Vercel y cargar las mismas variables de entorno del archivo `.env`.
