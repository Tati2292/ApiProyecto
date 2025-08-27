# ENDPOINTS – SGIPE

**Base URL:** `http://localhost:3000`

## Health
GET /info → 200 OK

## Auth
POST /api/auth/register
Body:
{
  "nombre":"Tatiana",
  "correo":"tatiana2292@gmail.com",
  "contrasena":"123456"
}

POST /api/auth/login
Body:
{
  "correo":"tatiana2292@gmail.com",
  "contrasena":"123456"
}

## Productos (JWT)
Authorization: Bearer {{token}}

POST /api/products
{ "name":"Cuaderno", "price":5000, "stock":10 }

GET /api/products
GET /api/products/:id
PUT /api/products/:id
DELETE /api/products/:id
