# Software Requirements Specification (SRS) - MetroMark

**Versión:** 1.0.0  
**Fecha:** Mayo 2026

## 1. Introducción
MetroMark es una aplicación web FullStack diseñada para centralizar y facilitar el acceso a ofertas de productos de consumo masivo en las principales cadenas de supermercados de Argentina. Integra logística de última milla y soporte automatizado mediante IA.

## 2. Descripción General
La plataforma permite a los usuarios navegar por un catálogo inteligente, filtrar por categorías y realizar compras seguras sincronizadas con una red de logística externa.

### 2.1 Funciones del Producto
- **Autenticación robusta:** Registro y Login tradicional o vía Google OAuth.
- **Catálogo Dinámico:** Visualización de productos con precios actualizados y descuentos.
- **Gestión de Carrito:** Selección de productos y cálculo automático de totales.
- **Perfil de Usuario:** Gestión de direcciones de envío y métodos de pago (Tarjetas).
- **Soporte por Etiquetas:** Sistema de chat categorizado para resolución de dudas frecuentes y tickets.

## 3. Requerimientos Específicos

### 3.1 Requerimientos Funcionales (RF)
- **RF-01:** El sistema debe permitir el inicio de sesión mediante Google SDK.
- **RF-02:** Los usuarios deben poder filtrar productos por categorías (Lácteos, Almacén, Bebidas, etc.).
- **RF-03:** El sistema debe validar que la dirección de envío esté completa antes de procesar una compra.
- **RF-04:** El sistema debe permitir la vinculación de múltiples tarjetas de crédito/débito.
- **RF-05:** Se debe generar un ticket de soporte ante consultas no resueltas por el sistema de etiquetas.

### 3.2 Requerimientos No Funcionales (RNF)
- **RNF-01 (Seguridad):** Las contraseñas deben cumplir con criterios de complejidad (8+ caracteres, mayúscula, número, símbolo).
- **RNF-02 (Rendimiento):** El tiempo de carga del catálogo no debe exceder los 2 segundos.
- **RNF-03 (Arquitectura):** El sistema debe seguir los principios SOLID y Clean Code para su mantenibilidad.
- **RNF-04 (Escalabilidad):** El backend debe soportar el crecimiento modular de rutas y modelos.

## 4. Interfaces Externas
- **Base de Datos:** MongoDB en puerto 27011.
- **Soporte:** Chat categorizado por etiquetas.
- **Autenticación:** Google Identity Platform.
