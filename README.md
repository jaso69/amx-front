# Control AMX

Interfaz web para el control de una sala AV mediante un controlador AMX. Permite encender/apagar equipos de video, seleccionar entradas, subir/bajar la tela de proyección y acceder a la matriz de video.

## Estructura

```
.
├── index.html        # Pantalla inicial: botón de encendido del sistema
├── control.html      # Panel de control con pestañas (Video, Audio, Iluminación, Varios)
├── matriz.html       # Matriz de video (acceso desde la pestaña de Video)
├── css/
│   └── styles.css    # Estilos de toda la aplicación
└── js/
    ├── app.js        # Lógica de index.html (encendido y configuración)
    └── control.js    # Lógica de control.html (pestañas, configuración, navegación)
```

## Funcionalidades

- **Encendido del sistema**: `index.html` con botón de power que redirige al panel de control.
- **Pestaña Video**:
  - 4 monitores Philips con encendido/apagado, LED de comunicación y selector de entrada (HDMI / DP / DVI).
  - Pantalla LED con encendido/apagado, LED de comunicación y selector de entrada.
  - Proyector NEC con encendido/apagado, LED de comunicación y selector de entrada.
  - Tela de proyección con subida/bajada.
  - Botón de acceso a la matriz de video.
- **Configuración**: IP y puerto del controlador AMX, almacenados en `localStorage`.

## Uso

Abrir `index.html` en un navegador. Para configurar la IP del controlador AMX, usar el botón de configuración (icono de engranaje).

## Estado

Frontend en desarrollo. La lógica de comunicación con el controlador AMX aún no está conectada; actualmente los controles son solo visuales.
