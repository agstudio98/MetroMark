# Modelos de Base de Datos - MetroMark

MetroMark utiliza **MongoDB** con la biblioteca **Mongoose** para la definición de esquemas y validación.

## 1. Colección: Users
Almacena la identidad y preferencias de los clientes.
- `name`: String (requerido).
- `email`: String (único, requerido).
- `password`: String (hash).
- `address`: Objeto (Calle, Ciudad, Código Postal).
- `paymentMethods`: Array de Sub-documentos (Tipo, Últimos 4, Expiración).

## 2. Colección: Products
Almacena el catálogo de supermercados.
- `nameKey`: String (ID para i18n).
- `price`: Number.
- `categoryKey`: String (pantry, dairy, beverages, etc.).
- `market`: String (Nombre del supermercado).
- `image`: URL / String.
- `branch_id`: Referencia a `Branch`.

## 3. Colección: Orders
Gestión de transacciones de compra.
- `user_id`: Referencia a `User`.
- `products`: Array de `{ product_id, quantity }`.
- `status`: String (Pending, Processing, Completed).
- `total`: Number.

## 4. Colección: Support
Tickets de soporte e interacción con IA.
- `user_id`: Referencia a `User`.
- `message`: String.
- `label`: Enum (billing, delivery, technical, product, other).
- `status`: Enum (open, in-progress, resolved).
- `ai_response`: String (almacena la respuesta generada por Gemini).

## 5. Colecciones de Configuración
- **Branches:** Nombre y ubicación física.
- **PurchaseModes:** Modos de entrega y sus descripciones.
