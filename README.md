## 👥 Integrantes

- **Franco Alfaro** — `260566`
- **Matias Friedmann** — `282102`
- **Nicolas Pereiro** — `284068`

## 📝 Descripción del Proyecto: Relatia Frontend

**Relatia Frontend** es la interfaz web del ecosistema Relatia, desarrollada con React, TypeScript y Vite. Permite la gestión integral de clientes, empresas, negociaciones, equipos y usuarios, integrándose con los microservicios del sistema Relatia

## 📹 Demo
[Relatia Demo Parte 1](https://youtu.be/ftaLK4k_uTE)

[Relatia Demo Parte 2](https://youtu.be/8-YnhHNThq0)

## 🎯 Propósito

El objetivo principal del frontend es:

- Proveer una interfaz intuitiva y moderna para la administración comercial
- Visualizar y gestionar clientes, empresas, contactos, negociaciones y equipos
- Facilitar la interacción con los microservicios mediante API REST
- Mostrar registros, gráficos y tablas para el seguimiento de oportunidades y eventos

## 🔧 Alcance

Las funcionalidades principales incluyen:

- Listado, alta, edición y eliminación de clientes, empresas, contactos, negociaciones y equipos
- Visualización de eventos y auditoría
- Gestión de usuarios y claves API
- Gráficos de oportunidades y tablas interactivas
- Mensajes de confirmación y alertas
- Navegación protegida por roles (admin, miembro)

## 🏗️ Arquitectura

El frontend está estructurado en carpetas:

- **components/**: Componentes reutilizables para formularios, listas, tarjetas, modales y gráficos
- **models/**: Definición de entidades y DTOs utilizados en la interfaz
- **pages/**: Vistas principales para cada módulo (Clientes, Empresas, Negociaciones, Equipos, Dashboard, etc.)
- **services/**: Servicios para la comunicación con las APIs REST de los microservicios
- **public/**: Recursos estáticos
- **index.html / main.tsx**: Punto de entrada de la aplicación

## ⚡ Configuración y Ejecución con Docker

### Prerrequisitos

- **Node.js 18+**
- **Docker Desktop**

### Paso a Paso para levantar el frontend con Docker

1. Clona el repositorio y navega al directorio `Relatia`.
2. Ejecuta el siguiente comando en la terminal (PowerShell o Bash):

	```powershell
	docker build -t relatia-frontend .
	docker run -p 80:80 relatia-frontend
	```

	Esto realizará:
	- La construcción de la imagen Docker usando el `Dockerfile` incluido.
	- Instalación de dependencias y construcción del proyecto con Vite.
	- Configuración de variables de entorno necesarias para la integración con los microservicios.
	- Ejecución del servidor web en el puerto 80.

3. La aplicación estará disponible en `http://localhost`.

### Variables de Entorno

El archivo `.env` permite configurar las URLs de los microservicios y otras variables necesarias. Puedes personalizarlas antes de construir la imagen Docker.

## 🌐 Principales Vistas y Funcionalidades

- **Clientes**: Listado, alta, edición, contactos y negociaciones
- **Empresas**: Listado, alta, edición, miembros
- **Oportunidades**: Visualización, edición, historial de etapas y eventos
- **Equipos**: Gestión de equipos y miembros
- **Dashboard**: Gráficos de oportunidades y auditoría
- **Login / SignUp**: Autenticación y registro de usuarios
- **Navegación**: Menú principal y rutas protegidas

## 🛠️ Tecnologías Utilizadas

- **React**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Docker**