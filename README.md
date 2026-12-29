# Agent Skills

[Español](#español) · [English](#english)

## Español

Colección de skills reutilizables y plantillas de proyectos para agentes de código. Ejecuta `ag-skills` directamente desde [GitHub](https://github.com/andresg9108/skills) con `npx`, sin publicar un paquete propio en npm. El comando usa el [CLI `skills`](https://github.com/vercel-labs/skills) para instalar las skills incluidas en la versión descargada.

### Crear un proyecto

Usa `create` para generar un proyecto nuevo con los archivos de la aplicación, Docker, las reglas del proyecto y las skills correspondientes. Para un proyecto que ya existe, usa [`add`](#listar-e-instalar-skills) para instalar solo las skills que necesites.

```bash
npx github:andresg9108/skills create frontend mi-frontend
npx github:andresg9108/skills create backend mi-backend
```

- [Frontend con Astro y React](docs/frontend.md#español): instalación con `npx`, primer arranque y comandos de `run.sh`.
- [Backend con PHP, MySQL y Mailpit](docs/backend.md#español): instalación con `npx`, comandos de `run.sh` y pruebas de la API, Excel y correo.

Node.js y `npx` se necesitan para generar los archivos. Para correr el proyecto generado solo necesitas Docker con Compose v2 o posterior; `run.sh` usa Bash.

**Requisitos:** Node.js 22.20.0 o superior y npm (`npx`). Ejecuta los comandos desde la raíz del proyecto donde quieras usar las skills.

### Listar e instalar skills

```bash
# Listar todos los grupos y sus skills
npx github:andresg9108/skills list

# Listar solo las skills de un grupo
npx github:andresg9108/skills list ag-astro-frontend

# Instalar una skill en OpenCode
npx github:andresg9108/skills add ag-astro-frontend react-record-forms -a opencode

# Instalar las seis skills del grupo
npx github:andresg9108/skills add ag-astro-frontend -a opencode
```

Para instalar varias skills de un mismo grupo, escribe sus nombres separados por espacios después del grupo. Omite todos los nombres para instalar el grupo completo. Ejecuta `npx github:andresg9108/skills --help` para ver todas las opciones.

### Elegir agente y alcance

- Cambia `-a opencode` por `-a claude-code`, `-a codex` u otro [agente compatible](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). Para seleccionar varios, usa, por ejemplo, `-a opencode -a claude-code`.
- La instalación es por proyecto de forma predeterminada. Añade `-g` para instalar las skills para tu usuario y usarlas en distintos proyectos.

Si prefieres el CLI estándar y su seguimiento de GitHub para `skills update`, puedes instalar directamente con `npx skills add andresg9108/skills --skill react-record-forms -a opencode`. Para un grupo completo, usa `npx skills add https://github.com/andresg9108/skills/tree/main/ag-astro-frontend --skill '*' -a opencode`.

### Grupos

| Grupo | Skills |
| --- | --- |
| [`ag-agent-workflow`](ag-agent-workflow/) | `final-answers-and-considerations`, `project-readme-maintenance` |
| [`ag-astro-frontend`](ag-astro-frontend/) | `astro-react-islands`, `astro-reporting-patterns`, `declarative-form-tables`, `frontend-component-foundations`, `react-entity-pickers`, `react-record-forms` |
| [`ag-opencode-maintenance`](ag-opencode-maintenance/) | `opencode-builder` |
| [`ag-php-backend`](ag-php-backend/) | `mysql-schema-evolution`, `php-domain-and-persistence`, `php-json-endpoints`, `php-reporting-apis`, `php-source-conventions` |

**Licencia:** [MIT](LICENSE.txt).

## English

A collection of reusable skills and starter projects for coding agents. Run `ag-skills` directly from [GitHub](https://github.com/andresg9108/skills) with `npx`, without publishing a separate npm package. It uses the [`skills` CLI](https://github.com/vercel-labs/skills) to install the skills bundled with the downloaded version.

### Create a project

Use `create` to scaffold a new project with application files, Docker, project rules, and the relevant skills. For an existing project, use [`add`](#list-and-install-skills) to install only the skills you need.

```bash
npx github:andresg9108/skills create frontend my-frontend
npx github:andresg9108/skills create backend my-backend
```

- [Astro and React frontend](docs/frontend.md#english): install with `npx`, start the project, and use `run.sh`.
- [PHP, MySQL, and Mailpit backend](docs/backend.md#english): install with `npx`, use `run.sh`, and try the API, Excel export, and email.

Node.js and `npx` are required to generate files. Running the generated project only requires Docker with Compose v2 or later; `run.sh` uses Bash.

**Requirements:** Node.js 22.20.0 or later and npm (`npx`). Run these commands from the root of the project where you want to use the skills.

### List and install skills

```bash
# List all groups and their skills
npx github:andresg9108/skills list

# List skills in a single group
npx github:andresg9108/skills list ag-astro-frontend

# Install one skill for OpenCode
npx github:andresg9108/skills add ag-astro-frontend react-record-forms -a opencode

# Install all six skills in the group
npx github:andresg9108/skills add ag-astro-frontend -a opencode
```

To install several skills from one group, pass their names separated by spaces after the group name. Omit all skill names to install the entire group. Run `npx github:andresg9108/skills --help` to see all options.

### Choose an agent and scope

- Replace `-a opencode` with `-a claude-code`, `-a codex`, or another [supported agent](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). To target multiple agents, use, for example, `-a opencode -a claude-code`.
- Skills are installed for the current project by default. Add `-g` to install them for your user account and use them across projects.

If you prefer the standard CLI and its GitHub tracking for `skills update`, install directly with `npx skills add andresg9108/skills --skill react-record-forms -a opencode`. For a whole group, use `npx skills add https://github.com/andresg9108/skills/tree/main/ag-astro-frontend --skill '*' -a opencode`.

### Groups

| Group | Skills |
| --- | --- |
| [`ag-agent-workflow`](ag-agent-workflow/) | `final-answers-and-considerations`, `project-readme-maintenance` |
| [`ag-astro-frontend`](ag-astro-frontend/) | `astro-react-islands`, `astro-reporting-patterns`, `declarative-form-tables`, `frontend-component-foundations`, `react-entity-pickers`, `react-record-forms` |
| [`ag-opencode-maintenance`](ag-opencode-maintenance/) | `opencode-builder` |
| [`ag-php-backend`](ag-php-backend/) | `mysql-schema-evolution`, `php-domain-and-persistence`, `php-json-endpoints`, `php-reporting-apis`, `php-source-conventions` |

**License:** [MIT](LICENSE.txt).
