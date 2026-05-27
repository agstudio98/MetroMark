# User Stories - MetroMark

Este documento detalla las historias de usuario que componen el núcleo funcional de la plataforma.

## Épica 1: Gestión de Identidad

### US-01: Registro de Usuario
**Como** cliente nuevo  
**Quiero** crear una cuenta en MetroMark  
**Para** poder realizar compras y guardar mis preferencias.  
- **Criterios de Aceptación:**
  - Validar correo @gmail.com.
  - Validar complejidad de contraseña.
  - No permitir correos duplicados.

### US-02: Login Social
**Como** usuario recurrente  
**Quiero** iniciar sesión con mi cuenta de Google  
**Para** acceder rápidamente sin recordar una contraseña adicional.  
- **Criterios de Aceptación:**
  - El sistema debe obtener nombre y foto de perfil desde Google.
  - Generar un JWT de sesión por 30 días.

## Épica 2: Experiencia de Compra

### US-03: Navegación de Catálogo
**Como** cliente  
**Quiero** ver los productos destacados y filtrarlos por categoría  
**Para** encontrar rápidamente las ofertas que necesito.  
- **Criterios de Aceptación:**
  - Cambio dinámico de idioma (ES/EN) en los nombres de productos.
  - Búsqueda por texto en tiempo real.

### US-04: Proceso de Checkout
**Como** cliente autenticado  
**Quiero** confirmar mi compra  
**Para** que el sistema asigne un repartidor de forma inmediata.  
- **Criterios de Aceptación:**
  - Verificar que el usuario tenga dirección y tarjeta vinculada.
  - Mostrar diálogo de confirmación con el total.

## Épica 3: Soporte y Atención

### US-05: Consulta por Etiquetas
**Como** usuario con dudas  
**Quiero** navegar por el sistema de etiquetas  
**Para** obtener respuestas rápidas sobre envíos y pagos.  
- **Criterios de Aceptación:**
  - El sistema debe permitir seleccionar una categoría (Facturación, Envío, Técnico).
  - Si no hay solución, permitir crear un ticket.
