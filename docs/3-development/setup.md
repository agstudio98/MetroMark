# Guía de Instalación y Setup

Siga estos pasos para poner en marcha el entorno de desarrollo de MetroMark.

## 1. Requisitos Previos
- **Node.js** (v18 o superior).
- **pnpm** (Gestor de paquetes recomendado).
- **MongoDB** instalado localmente.

## 2. Configuración de Base de Datos
MetroMark usa una instancia personalizada de MongoDB.
1. Asegúrese de que el puerto **27011** esté disponible.
2. El backend está configurado para usar los directorios `backend/data/db` y `backend/data/log`.
3. Iniciar el servicio (Linux):
   ```bash
   mongod --config ./backend/mongod.conf
   ```

## 3. Instalación de Dependencias

### Backend
```bash
cd backend
pnpm install
```

### Frontend
```bash
cd frontend/metromark
pnpm install
```

## 4. Variables de Entorno
Cree un archivo `.env` en la carpeta `backend/`:
```env
PORT=3001
MONGODB_URI=mongodb://127.0.0.1:27011/dbMetroMark
JWT_SECRET=tu_clave_secreta
GOOGLE_CLIENT_ID=tu_client_id_google
```

## 5. Ejecución del Proyecto

### Iniciar Backend
```bash
cd backend
pnpm dev
```

### Iniciar Frontend
```bash
cd frontend/metromark
pnpm dev
```

## 6. Pruebas Unitarias
Para ejecutar la suite de pruebas de Jest:
```bash
cd backend
pnpm test
```
