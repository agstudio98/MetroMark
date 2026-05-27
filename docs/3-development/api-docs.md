# Documentación de la API - MetroMark v1

**Base URL:** `http://localhost:3001/api`

## 1. Autenticación

### Login Tradicional
`POST /users/login`
- **Body:** `{ "email": "...", "password": "..." }`
- **Respuesta:** Objeto de usuario completo.

### Registro
`POST /users/register`
- **Body:** `{ "name": "...", "email": "...", "password": "..." }`
- **Reglas:** Solo @gmail.com, validación de contraseña fuerte.

### Google OAuth
`POST /auth/google`
- **Body:** `{ "idToken": "..." }`
- **Respuesta:** `{ "user": {...}, "token": "..." }`

## 2. Productos

### Listar Productos
`GET /products`
- **Filtros:** (Próximamente vía query params).
- **Respuesta:** Array de productos.

### Gestionar Producto (Admin)
- `POST /products`: Crear.
- `PUT /products/:id`: Actualizar.
- `DELETE /products/:id`: Eliminar.

## 3. Usuario y Perfil

### Actualizar Perfil
`PUT /users/:id/profile`
- **Body:** `{ "name", "address": { "street", "city", "zipCode" } }`

### Métodos de Pago
- `POST /users/:id/payment-methods`: Agregar tarjeta.
- `DELETE /users/:id/payment-methods/:methodId`: Eliminar tarjeta.

## 4. Soporte

### Crear Consulta
`POST /support`
- **Body:** `{ "user_id", "message", "label", "subLabel" }`

### Historial
`GET /support`
- Devuelve tickets previos del usuario autenticado.

---

## Estructura de Respuesta Estándar
Todas las respuestas siguen este formato:
```json
{
  "statusCode": 200,
  "data": { ... },
  "message": "Operación exitosa",
  "success": true
}
```
