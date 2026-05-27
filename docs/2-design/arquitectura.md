# Arquitectura del Sistema - MetroMark

## 1. Stack Tecnológico (MERN)
MetroMark utiliza el stack **MERN** modernizado para ofrecer una experiencia reactiva y escalable.

- **M**ongoDB: Base de datos NoSQL para almacenamiento flexible de documentos (Usuarios, Productos, Órdenes).
- **E**xpress: Framework web para Node.js que gestiona las rutas y middleware de la API.
- **R**eact (Vite + TypeScript): Biblioteca de UI para interfaces de usuario rápidas y tipadas.
- **N**ode.js: Entorno de ejecución para el servidor backend.

## 2. Patrones de Diseño y Estándares
El proyecto se rige por estándares de ingeniería de alta calidad:

### 2.1 Principios SOLID
- **SRP (Single Responsibility):** Cada controlador, modelo y componente tiene una única función (ej. `authController` solo maneja identidad).
- **OCP (Open/Closed):** El sistema de rutas (`routes/index.js`) permite añadir nuevos módulos sin alterar el núcleo.
- **LSP (Liskov Substitution):** Gestión de errores estandarizada mediante la clase `ApiError`.

### 2.2 Clean Code
- **Separación de Capas:** Clara distinción entre Modelos, Controladores, Rutas y Middleware.
- **Código Declarativo:** Uso de métodos funcionales en JavaScript y esquemas de Mongoose autodescriptivos.
- **Internacionalización (i18n):** Cero strings estáticos en el frontend; todo se maneja vía archivos JSON de idiomas.

## 3. Flujo de Datos
1. **Frontend:** React despacha peticiones HTTP mediante `fetch`.
2. **Middleware:** Express procesa CORS, parseo de JSON y logs.
3. **Controladores:** Ejecutan la lógica de negocio y llaman a los modelos.
4. **Modelos:** Mongoose interactúa con MongoDB y devuelve los datos.
5. **Respuesta:** Se normaliza mediante `ApiResponse` y se envía al cliente.

## 4. Infraestructura
- **Servidor:** Puerto 3001.
- **Base de Datos:** Instancia de MongoDB local en el puerto 27011 configurada vía `mongod.conf`.
