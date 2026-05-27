# Diagrama de Secuencia - Chat por Etiquetas

Este diagrama describe el flujo de soporte categorizado por etiquetas, que reemplaza al chat con IA.

```mermaid
sequenceDiagram
    participant U as Usuario
    participant F as Frontend (FloatingSupport)
    participant B as Backend (supportController)
    participant DB as MongoDB

    U->>F: Abre el widget de soporte
    F->>B: GET /api/support (Historial)
    B->>DB: Busca tickets del usuario
    DB-->>B: Retorna lista de tickets
    B-->>F: Responde con historial
    F-->>U: Muestra historial y opciones iniciales

    U->>F: Selecciona Etiqueta (ej: Billing)
    F-->>U: Muestra Sub-etiquetas (ej: Pago fallido)
    U->>F: Selecciona Sub-etiqueta
    F-->>U: Muestra solución predefinida

    alt No se resuelve la duda
        U->>F: Clic en "Enviar Ticket"
        F->>B: POST /api/support { message, label, subLabel }
        B->>DB: Crea nuevo ticket
        DB-->>B: Confirmación
        B-->>F: Ticket creado (201 Created)
        F-->>U: Muestra confirmación y actualiza historial
    end
```
