# Gestor De Tareas Básico

## Descripción del Proyecto

Aplicación web full-stack para gestionar tareas que permite crear, listar, completar y eliminar tareas de forma sencilla. El proyecto está dividido en dos componentes principales:

- **client/** - Frontend con Angular 21.
- **server/** - Backend API REST con .NET Core 9.

## Características

- ✅ Crear nuevas tareas
- ✅ Listar todas las tareas
- ✅ Marcar tareas como completadas/pendientes
- ✅ Editar tareas existentes
- ✅ Eliminar tareas
- ✅ Almacenamiento en memoria (sin base de datos)
- ✅ API RESTful

## Requerimientos

### Para el Frontend (client/)
- Node.js 18.x o superior
- npm 9.x o superior
- Angular CLI 21.x

### Para el Backend (server/)
- .NET SDK 9.0 o superior

### Verificar Instalaciones

```bash
# Verificar Node.js
node --version

# Verificar npm
npm --version

# Verificar .NET SDK
dotnet --version

# Instalar Angular CLI (si no está instalado)
npm install -g @angular/cli
```

## Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone <url-del-repositorio> gestor-de-tareas-basico
cd gestor-de-tareas-basico
```

### 2. Configurar el Backend (server/)

```bash
# Navegar a la carpeta del servidor
cd server

# Restaurar dependencias
dotnet restore

# Compilar el proyecto
dotnet build
```

### 3. Configurar el Frontend (client/)

```bash
# Navegar a la carpeta del cliente
cd ../client

# Instalar dependencias
npm install
```

## Ejecución del Proyecto

### Iniciar el Backend

```bash
# Desde la carpeta server/
cd server

# Ejecutar el servidor
dotnet run

# O en modo desarrollo con hot-reload
dotnet watch run
```

### Iniciar el Frontend

```bash
# Desde la carpeta client/ (en una terminal diferente)
cd client

# Ejecutar la aplicación Angular
ng serve

# O especificar puerto personalizado
ng serve --port 4200
```

La aplicación estará disponible en: `http://localhost:4200`

## Endpoints de la API

### Tareas (Tasks)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/tasks` | Obtener todas las tareas |
| GET | `/api/tasks/{id}` | Obtener una tarea por ID |
| POST | `/api/tasks` | Crear una nueva tarea |
| PUT | `/api/tasks/{id}` | Actualizar una tarea existente |
| DELETE | `/api/tasks/{id}` | Eliminar una tarea |

