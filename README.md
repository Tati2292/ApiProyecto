# SGIPE – API (EV03/EV04)

API REST con **Node.js + Express + MongoDB Atlas (Mongoose)**. Incluye autenticación (registro/login con JWT) y CRUD de productos protegido.

## Requisitos
- Node.js 18+
- Cuenta de MongoDB Atlas (IP whitelisteada)

## Configuración
```bash
npm install
cp .env.example .env
# edita .env con tu cadena SRV de Atlas, p. ej.:
# MONGO_URI=mongodb+srv://usuario:pass@cluster0.xxxxx.mongodb.net/aa5ev01?retryWrites=true&w=majority&appName=TuApp
# PORT=3000
# JWT_SECRET=un_secreto_largo
npm run dev
```
Debes ver: `✅ Conectado a MongoDB` y `🚀 Servidor escuchando en http://localhost:3000`

## Endpoints principales
- **GET** `/info` – healthcheck
- **POST** `/api/auth/register` – registrar usuario
- **POST** `/api/auth/login` – iniciar sesión (devuelve token)
- **/api/products** – CRUD (protected, requiere `Authorization: Bearer <token>`)

## Postman
Importa `postman/SGIPE.postman_collection.json` y selecciona el environment `postman/Local.postman_environment.json`.
