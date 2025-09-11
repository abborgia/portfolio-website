# Mi Portafolio Profesional

Este es el repositorio de mi portafolio profesional, desarrollado con Angular para el frontend y FastAPI (Python) para el backend. Todo el proyecto está dockerizado para un despliegue y desarrollo sencillos.

## Tecnologías Utilizadas

*   **Frontend:** Angular, TypeScript, Tailwind CSS
*   **Backend:** FastAPI, Python, PostgreSQL
*   **Orquestación:** Docker, Docker Compose
*   **Servidor Frontend:** Nginx

## Cómo Ejecutar el Proyecto

Gracias a Docker, levantar todo el entorno es muy sencillo.

### Prerrequisitos

*   Tener instalado [Docker](https://www.docker.com/get-started) y Docker Compose.
*   Un archivo `.env` en la raíz del proyecto con las variables de entorno para la base de datos (`POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`).

### Pasos

1.  **Construir y Ejecutar los Contenedores:**
    Desde la raíz del proyecto, ejecuta el siguiente comando. La primera vez puede tardar unos minutos mientras se construyen las imágenes de Docker.
    ```bash
    docker-compose up --build -d
    ```

2.  **Acceder a la Aplicación:**
    ¡Listo! Abre tu navegador y ve a [http://localhost](http://localhost). Deberías ver tu portafolio funcionando.

## Detener la Aplicación

Para detener todos los contenedores, ejecuta:
```bash
docker-compose down
```
