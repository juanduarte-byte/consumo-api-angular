# 📱 Gestión de Usuarios - Angular

Aplicación web desarrollada con Angular para la gestión completa de usuarios mediante el consumo de una API REST. Proyecto creado como parte de la **Tarea 1: Consumo de una API REST con Angular**.

## 🎯 Objetivos Cumplidos

✅ Comprender el flujo de comunicación entre Angular y una API REST  
✅ Implementar peticiones HTTP (GET, POST, PUT, DELETE) con HttpClient  
✅ Diseñar interfaz moderna y responsiva con Angular Material  
✅ Aplicar buenas prácticas de arquitectura Angular  

## 🚀 Características

- **CRUD Completo**: Crear, leer, actualizar y eliminar usuarios
- **Interfaz Moderna**: Diseñada con Angular Material
- **Tabla Interactiva**: Con paginación, ordenamiento y búsqueda
- **Formularios Reactivos**: Validaciones en tiempo real
- **Notificaciones**: Feedback visual de operaciones con SnackBar
- **Responsive Design**: Adaptable a dispositivos móviles y tablets
- **Arquitectura Limpia**: Separación de responsabilidades (servicios/componentes)

## 🛠️ Tecnologías Utilizadas

- **Angular** v20.3.7
- **Angular Material** v20.2.13
- **TypeScript** 5.7.2
- **RxJS** 7.8.1
- **JSONPlaceholder API** (API REST de prueba)

## 📦 Instalación

### Prerrequisitos

- Node.js (versión 18 o superior recomendada)
- npm o yarn
- Angular CLI (`npm install -g @angular/cli`)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd consumo-api-angular
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar la aplicación**
   ```bash
   ng serve
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:4200
   ```

## 📂 Estructura del Proyecto

```
consumo-api-angular/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── usuarios-list/      # Componente de lista de usuarios
│   │   │   └── usuario-form/       # Componente de formulario (diálogo)
│   │   ├── services/
│   │   │   └── usuarios.ts         # Servicio HTTP para CRUD
│   │   ├── models/
│   │   │   └── usuario.interface.ts # Interfaz TypeScript
│   │   ├── app.ts                   # Componente raíz
│   │   ├── app.routes.ts           # Configuración de rutas
│   │   └── app.config.ts           # Configuración de providers
│   ├── styles.css                   # Estilos globales
│   └── index.html                   # HTML principal
├── angular.json                     # Configuración de Angular
├── package.json                     # Dependencias del proyecto
└── README.md                        # Este archivo
```

## 🎨 Módulos de Angular Material Utilizados

- `MatTableModule` - Tabla de datos
- `MatPaginatorModule` - Paginación
- `MatSortModule` - Ordenamiento de columnas
- `MatFormFieldModule` - Campos de formulario
- `MatInputModule` - Inputs de texto
- `MatButtonModule` - Botones
- `MatIconModule` - Iconos Material
- `MatDialogModule` - Diálogos modales
- `MatSnackBarModule` - Notificaciones
- `MatCardModule` - Tarjetas
- `MatToolbarModule` - Barra de navegación
- `MatProgressSpinnerModule` - Indicador de carga
- `MatTooltipModule` - Tooltips informativos

## 📋 Funcionalidades Principales

### 1. Listar Usuarios
- Muestra todos los usuarios en una tabla interactiva
- Columnas: ID, Nombre, Usuario, Email, Teléfono, Website, Acciones
- Indicador de carga mientras se obtienen los datos

### 2. Buscar Usuarios
- Campo de búsqueda en tiempo real
- Filtra por cualquier campo visible en la tabla

### 3. Paginación y Ordenamiento
- Paginador configurable (5, 10, 20 elementos por página)
- Ordenamiento por columnas (ID, Nombre, Usuario, Email)

### 4. Agregar Usuario
- Formulario modal con validaciones
- Campos obligatorios: Nombre, Usuario, Email, Teléfono, Website
- Validación de formato de email

### 5. Editar Usuario
- Precarga datos del usuario seleccionado
- Mismo formulario que agregar (reutilización)
- Actualiza la tabla inmediatamente

### 6. Eliminar Usuario
- Confirmación antes de eliminar
- Actualización automática de la tabla
- Notificación de éxito o error

### 7. Notificaciones
- Mensajes de éxito en verde
- Mensajes de error en rojo
- Se cierran automáticamente después de 3 segundos

## 🔌 API Utilizada

La aplicación consume la API pública de **JSONPlaceholder**:

- **Base URL**: `https://jsonplaceholder.typicode.com`
- **Endpoints**:
  - `GET /users` - Obtener todos los usuarios
  - `GET /users/:id` - Obtener un usuario específico
  - `POST /users` - Crear un nuevo usuario
  - `PUT /users/:id` - Actualizar un usuario
  - `DELETE /users/:id` - Eliminar un usuario

> **Nota**: JSONPlaceholder es una API de prueba que simula operaciones CRUD pero no persiste los datos. Las operaciones POST, PUT y DELETE retornan respuestas exitosas pero no modifican la base de datos real.

## 💡 Buenas Prácticas Implementadas

1. **Arquitectura**:
   - Separación de responsabilidades (servicios, componentes, modelos)
   - Componentes standalone (sin módulos)
   - Tipado fuerte con TypeScript

2. **Código**:
   - Comentarios descriptivos sin redundancias
   - Nombres de variables y funciones claros
   - Manejo de errores centralizado

3. **UX/UI**:
   - Feedback visual en todas las operaciones
   - Diseño responsivo
   - Accesibilidad (tooltips, labels, aria-labels)
   - Animaciones suaves

4. **Formularios**:
   - Validaciones en tiempo real
   - Mensajes de error descriptivos
   - Deshabilitación de botón guardar si el formulario es inválido

## 🧪 Comandos Útiles

```bash
# Iniciar servidor de desarrollo
ng serve

# Compilar para producción
ng build

# Ejecutar pruebas unitarias
ng test

# Ejecutar pruebas e2e
ng e2e

# Generar nuevo componente
ng generate component nombre-componente

# Generar nuevo servicio
ng generate service nombre-servicio
```

## 📱 Responsive Design

La aplicación está optimizada para diferentes tamaños de pantalla:

- **Desktop** (>768px): Vista completa con tabla expandida
- **Tablet** (768px): Tabla con scroll horizontal si es necesario
- **Mobile** (<768px): Elementos apilados verticalmente, fuentes más pequeñas

## 🐛 Solución de Problemas

### La aplicación no inicia
```bash
# Limpieza y reinstalación
rm -rf node_modules package-lock.json
npm install
ng serve
```

### Errores de compilación
```bash
# Verificar versión de Angular CLI
ng version

# Actualizar Angular CLI
npm install -g @angular/cli@latest
```

## 👨‍💻 Autor

Proyecto desarrollado como parte del curso de Aplicaciones Web - UTM

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Agradecimientos

- JSONPlaceholder por proporcionar una API REST gratuita
- Angular Team por el excelente framework
- Material Design por los componentes UI

---

**Nota**: Este proyecto fue creado con fines educativos para demostrar el consumo de APIs REST con Angular y la implementación de operaciones CRUD completas.
