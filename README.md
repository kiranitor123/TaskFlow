# TaskFlow

Aplicación de gestión de tareas colaborativas construida con Angular.

## Instrucciones de ejecución

1. Instalar dependencias: `npm install`
2. Ejecutar la aplicación: `ng serve`
3. Abrir en el navegador: `http://localhost:4200`

## Respuestas Técnicas

### 1. ¿Cómo manejarías el refresh token en una integración real con Azure AD B2C?
Utilizaría un interceptor HTTP dedicado exclusivamente a manejar errores 401 (Unauthorized). Cuando el `accessToken` expire, el interceptor detendría las peticiones pendientes, usaría el `refreshToken` almacenado (preferiblemente en una cookie `HttpOnly` para seguridad) para solicitar un nuevo par de tokens a Azure AD, actualizaría el almacenamiento y reintentaría las peticiones originales.

### 2. ¿Qué estrategia usarías para cachear las respuestas de la API de tareas?
Implementaría una estrategia de cacheo en el `TaskService` utilizando RxJS con `shareReplay(1)`. Esto permite compartir la última respuesta de la API entre múltiples suscriptores y reducir el número de peticiones. Además, utilizaría un mecanismo de invalidación de caché basado en tiempo (`TTL - Time To Live`) para asegurar que los datos no queden obsoletos.

### 3. ¿Cómo implementarías Server-Side Rendering (SSR) en esta aplicación y qué beneficios traería?
Utilizaría Angular Universal (`ng add @angular/ssr`). Esto permitiría que el servidor renderice las páginas inicialmente, enviando HTML pre-renderizado al navegador.
**Beneficios:**
* **Mejor SEO:** Los motores de búsqueda pueden indexar el contenido fácilmente.
* **Mejor rendimiento percibido (FCP):** El usuario ve el contenido más rápido, ya que no tiene que esperar a que se descargue y ejecute todo el bundle de JS antes de ver algo en pantalla.