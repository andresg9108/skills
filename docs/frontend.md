# Frontend · Astro y React

[Español](#español) · [English](#english)

## Español

**Para generar:** Node.js 22.20.0 o superior y npm (`npx`). **Para ejecutar:** Docker en marcha con Compose v2 o posterior. Bash solo es necesario para `run.sh`. Astro y las dependencias se instalan dentro de Docker. La primera ejecución necesita acceso a Internet para descargar la imagen y los paquetes.

```bash
npx github:andresg9108/skills create frontend mi-frontend
cd mi-frontend
./run.sh first
```

La carpeta de destino debe ser nueva o estar vacía. Abre [http://localhost:4321](http://localhost:4321) y pulsa **Sumar un clic** para probar el componente React. El frontend funciona por separado; no necesita un backend. Los cambios en `src/` se recargan automáticamente. Si el puerto está ocupado, añade `FRONTEND_PORT=4322` a un archivo `.env` en la raíz del proyecto.

| Comando | Qué hace |
| --- | --- |
| `./run.sh first` | Construye la imagen, instala dependencias y espera a que Astro responda. Úsalo también tras cambiar dependencias o configuración. |
| `./run.sh start` | Arranca el entorno de desarrollo y espera a que responda. |
| `./run.sh build` | Compila y verifica Astro dentro de un contenedor temporal. No exporta `dist/` al host. |
| `./run.sh bash` | Abre Bash en el contenedor de Astro en ejecución. |
| `./run.sh logs` | Sigue los registros; `Ctrl+C` cierra la vista sin detener el servicio. |
| `./run.sh stop` | Detiene el contenedor. |
| `./run.sh help` | Muestra la lista de comandos. |

Sin Bash, ejecuta `docker compose up --build` desde la raíz. La plantilla incluye `AGENTS.md`, las reglas en `.opencode/project-rules/` y las skills de Astro y flujo de trabajo para OpenCode.

## English

**To generate:** Node.js 22.20.0 or later and npm (`npx`). **To run:** Docker running with Compose v2 or later. Bash is only required for `run.sh`. Astro and its dependencies are installed inside Docker. On the first run, Docker needs internet access to download the image and packages.

```bash
npx github:andresg9108/skills create frontend my-frontend
cd my-frontend
./run.sh first
```

The destination must be new or empty. Open [http://localhost:4321](http://localhost:4321) and click **Sumar un clic** to try the React component. The frontend runs independently and needs no backend. Changes under `src/` reload automatically. If the port is busy, add `FRONTEND_PORT=4322` to a `.env` file in the project root.

| Command | What it does |
| --- | --- |
| `./run.sh first` | Builds the image, installs dependencies, and waits for Astro. Rerun it after changing dependencies or configuration. |
| `./run.sh start` | Starts the development service and waits for it to respond. |
| `./run.sh build` | Verifies the Astro build in a temporary container. Does not export `dist/` to the host. |
| `./run.sh bash` | Opens Bash in the running Astro container. |
| `./run.sh logs` | Follows logs; `Ctrl+C` exits the view without stopping the service. |
| `./run.sh stop` | Stops the container. |
| `./run.sh help` | Lists commands. |

Without Bash, run `docker compose up --build` from the project root. The starter includes `AGENTS.md`, `.opencode/project-rules/`, and Astro and workflow skills for OpenCode.
