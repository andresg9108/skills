# Backend · PHP, MySQL y Mailpit

[Español](#español) · [English](#english)

## Español

**Para generar:** Node.js 22.20.0 o superior y npm (`npx`). **Para ejecutar:** Docker en marcha con Compose v2 o posterior. Bash solo es necesario para `run.sh`. PHP, Apache, Composer, MySQL y Mailpit funcionan dentro de Docker. El primer arranque necesita acceso a Internet para descargar imágenes y dependencias.

```bash
npx github:andresg9108/skills create backend mi-backend
cd mi-backend
./run.sh first
```

La carpeta de destino debe ser nueva o estar vacía. La API de desarrollo está en [localhost:8080](http://localhost:8080/health) y Mailpit en [localhost:8025](http://localhost:8025). El ejemplo no tiene autenticación y está pensado para desarrollo local.

### Archivos de entorno

`create backend` genera `.env` con los valores base y `.dev.env`, `.test.env` y `.prod.env` para sobrescribirlos según el entorno. Compose usa `DB_DATABASE`, `DB_USERNAME` y `DB_PASSWORD` tanto para inicializar MySQL como para conectar PHP; `DB_HOST=db` apunta al servicio de Compose. Puedes ajustar `BACKEND_PORT` y `MAILPIT_PORT` en el archivo correspondiente.

```bash
./run.sh first                   # Desarrollo: API 8080, Mailpit 8025
APP_ENV=test ./run.sh first      # Pruebas: API 8081, Mailpit 8026
APP_ENV=prod ./run.sh first      # Perfil local: API 8082, Mailpit 8027
APP_ENV=test ./run.sh stop       # Usa el mismo APP_ENV para operar ese entorno
```

Cada entorno tiene sus propios volúmenes de MySQL y Mailpit. Todos los valores son temporales; `.prod.env` es un ejemplo local y no configura un despliegue real. Los archivos de entorno se excluyen de Git y del contexto de construcción de Docker. Cambia el nombre, usuario o contraseña de MySQL antes del primer arranque: editar esos valores no modifica una base ya inicializada.

| Comando | Qué hace |
| --- | --- |
| `./run.sh first` | Construye la imagen, instala las dependencias de Composer y arranca los servicios. En un volumen nuevo, MySQL aplica el esquema base, los datos de ejemplo y la migración. |
| `./run.sh start` | Arranca los servicios y espera a que estén listos, conservando datos y correos. |
| `./run.sh build` | Reconstruye la imagen PHP. Ejecuta `./run.sh start` para aplicar la nueva imagen. |
| `./run.sh bash` | Abre Bash en el contenedor de la API. |
| `./run.sh mysql` | Abre el cliente MySQL conectado a la base de datos del ejemplo. |
| `./run.sh sql` | Aplica `sql/update/update.sql` a la base existente con el servicio MySQL en marcha. La migración de ejemplo puede reaplicarse sin borrar datos. |
| `./run.sh logs` | Sigue los registros; `Ctrl+C` cierra la vista sin detener los servicios. |
| `./run.sh stop` | Detiene los servicios sin borrar sus volúmenes. |
| `./run.sh help` | Muestra la lista de comandos. |

Sin Bash, ejecuta `docker compose up --build`. La plantilla incluye `AGENTS.md`, las reglas de backend en `.opencode/project-rules/` y las skills de PHP y flujo de trabajo para OpenCode.

### Probar el inventario

Consulta los datos de ejemplo en [GET `/api/products`](http://localhost:8080/api/products) y descarga el archivo [Excel](http://localhost:8080/api/inventory.xlsx) desde el navegador. Para probar una reserva puedes usar `curl` si está disponible:

```bash
curl -i http://localhost:8080/api/reservations \
  -H 'Content-Type: application/json' --data '{"product_id":1,"quantity":2}'
curl -i http://localhost:8080/api/reservations \
  -H 'Content-Type: application/json' --data '{"product_id":1,"quantity":999}'
```

Con los datos iniciales, la primera petición reduce el stock, registra el movimiento y deja un correo de confirmación en Mailpit. La segunda devuelve `409` y conserva el stock. Si el correo falla, la reserva sigue confirmada y la respuesta indica `email_sent: false`.

### Dónde están los ejemplos

| Carpeta | Ejemplo |
| --- | --- |
| `api/modules/inventory/` | Validación JSON, reserva y respuesta HTTP. |
| `php/model/` y `php/buss/` | Modelos Eloquent `Product` y `StockMovement`, y regla de reserva con transacción. |
| `excel/` | Exportación de inventario con PhpSpreadsheet. |
| `email/` y `email/templates/` | Envío local con PHPMailer, plantilla HTML y versión de texto plano. |
| `sql/structure/` | Tabla de productos y datos iniciales en archivos separados. |
| `sql/update/update.sql` | Migración que añade la tabla de movimientos sin cambiar los productos existentes. |

## English

**To generate:** Node.js 22.20.0 or later and npm (`npx`). **To run:** Docker running with Compose v2 or later. Bash is only required for `run.sh`. PHP, Apache, Composer, MySQL, and Mailpit all run in Docker. On the first run, Docker needs internet access to download images and dependencies.

```bash
npx github:andresg9108/skills create backend my-backend
cd my-backend
./run.sh first
```

The destination must be new or empty. The development API runs on [localhost:8080](http://localhost:8080/health) and Mailpit on [localhost:8025](http://localhost:8025). The demo has no authentication and is intended for local development.

### Environment files

`create backend` generates `.env` with shared defaults and `.dev.env`, `.test.env`, and `.prod.env` for environment-specific overrides. Compose uses `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` to initialize MySQL and connect PHP; `DB_HOST=db` points to the Compose service. Set `BACKEND_PORT` and `MAILPIT_PORT` in the relevant file to change the ports.

```bash
./run.sh first                   # Development: API 8080, Mailpit 8025
APP_ENV=test ./run.sh first      # Testing: API 8081, Mailpit 8026
APP_ENV=prod ./run.sh first      # Local profile: API 8082, Mailpit 8027
APP_ENV=test ./run.sh stop       # Use the same APP_ENV to manage that environment
```

Each environment has its own MySQL and Mailpit volumes. All values are temporary; `.prod.env` is a local example and does not configure a real deployment. Environment files are excluded from Git and the Docker build context. Change the MySQL database name, username, or password before the first start: editing these settings does not update an already initialized database.

| Command | What it does |
| --- | --- |
| `./run.sh first` | Builds the image, installs Composer dependencies, and starts the services. On a fresh volume, MySQL applies the base schema, seed data, and migration. |
| `./run.sh start` | Starts services and waits for readiness, preserving database and email data. |
| `./run.sh build` | Rebuilds the PHP image. Run `./run.sh start` to apply the new image. |
| `./run.sh bash` | Opens Bash in the API container. |
| `./run.sh mysql` | Opens the MySQL client connected to the example database. |
| `./run.sh sql` | Applies `sql/update/update.sql` to the existing database while MySQL is running. The sample migration can be reapplied without deleting data. |
| `./run.sh logs` | Follows logs; `Ctrl+C` exits the view without stopping services. |
| `./run.sh stop` | Stops services without deleting their volumes. |
| `./run.sh help` | Lists commands. |

Without Bash, run `docker compose up --build`. The starter includes `AGENTS.md`, backend rules in `.opencode/project-rules/`, and PHP and workflow skills for OpenCode.

### Try the inventory example

View the seed data at [GET `/api/products`](http://localhost:8080/api/products) and download the [Excel workbook](http://localhost:8080/api/inventory.xlsx) in your browser. To try a reservation, use `curl` if available:

```bash
curl -i http://localhost:8080/api/reservations \
  -H 'Content-Type: application/json' --data '{"product_id":1,"quantity":2}'
curl -i http://localhost:8080/api/reservations \
  -H 'Content-Type: application/json' --data '{"product_id":1,"quantity":999}'
```

With fresh seed data, the first request reduces stock, records the movement, and delivers a confirmation to Mailpit. The second returns `409` and leaves stock unchanged. If email fails, the reservation stays committed and the response reports `email_sent: false`.

### Where to find the examples

| Directory | Example |
| --- | --- |
| `api/modules/inventory/` | JSON validation, reservation, and HTTP response. |
| `php/model/` and `php/buss/` | Eloquent `Product` and `StockMovement` models and a transactional reservation rule. |
| `excel/` | Inventory export with PhpSpreadsheet. |
| `email/` and `email/templates/` | Local delivery with PHPMailer, an HTML template, and a plain-text alternative. |
| `sql/structure/` | Product schema and seed data in separate files. |
| `sql/update/update.sql` | Migration that adds the movements table while preserving existing product rows. |
