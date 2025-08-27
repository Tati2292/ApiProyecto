# EV04 – Pruebas con Postman

1) GET /info → 200 OK
2) POST /api/auth/register → 201 o 409 si ya existe
3) POST /api/auth/login → 200, guardar token en environment
4) CRUD Productos con header Authorization: Bearer {{token}}
   - POST /api/products → 201
   - GET /api/products → 200
   - GET /api/products/:id → 200
   - PUT /api/products/:id → 200
   - DELETE /api/products/:id → 204

Guarda capturas y exporta colección y environment.
