# ENDPOINTS – SGIPE API (Node + Express + MongoDB)

- **Base URL local:** `http://localhost:3000`
- **Formato:** JSON
- **Autenticación:** JWT (tipo Bearer) para endpoints protegidos

## Requisitos de headers
| Header               | Valor                  | ¿Cuándo?                   |
|----------------------|------------------------|----------------------------|
| Content-Type         | application/json       | En peticiones con cuerpo   |
| Authorization        | Bearer `<token>`       | Crear/Actualizar/Eliminar  |

---

## 0) Healthcheck
**GET** `/info`

**200 OK**
```json
{ "name": "SGIPE API", "version": "1.0.0", "status": "ok" }
