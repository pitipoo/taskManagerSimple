# TaskFlow - Sistema de Gestión de Tareas Moderno

Sistema de gestión de tareas y proyectos con diseño moderno, completamente serverless y basado en localStorage. Desarrollado con HTML, CSS puro y JavaScript para una experiencia de usuario excepcional sin dependencias externas.

## 🎨 Características

- **Diseño Moderno**: Interfaz glassmorphism con gradientes y animaciones suaves
- **Serverless**: Funciona completamente en el navegador sin backend
- **Almacenamiento Local**: Usa localStorage del navegador para persistencia
- **CSS Puro**: Estilos modernos y responsive sin dependencias externas
- **Arquitectura Modular**: Código organizado en archivos por funcionalidad
- **Funcionalidades Completas**: Todas las características de gestión de tareas y proyectos
- **Vercel Ready**: Configurado para deployment instantáneo en Vercel

## ✨ Funcionalidades

1. **Autenticación**: Login básico con múltiples usuarios
2. **CRUD de Tareas**: Crear, leer, actualizar y eliminar tareas
3. **CRUD de Proyectos**: Gestión completa de proyectos
4. **Sistema de Comentarios**: Comentarios en tareas
5. **Historial y Auditoría**: Registro completo de cambios
6. **Notificaciones**: Sistema de notificaciones por usuario
7. **Búsqueda Avanzada**: Búsqueda con múltiples filtros
8. **Generación de Reportes**: Reportes de tareas, proyectos y usuarios
9. **Exportación CSV**: Exportar datos a CSV

## 🚀 Uso Local

1. Clona el repositorio
2. Abre `index.html` en cualquier navegador moderno
3. Usa las credenciales por defecto:
   - Usuario: `admin`
   - Contraseña: `admin`
4. Explora las diferentes pestañas para usar las funcionalidades

## 🌐 Deployment en Vercel

### Opción 1: Vía Git (Recomendado)

1. Sube tu código a GitHub/GitLab/Bitbucket
2. Ve a [vercel.com](https://vercel.com) e inicia sesión
3. Importa tu repositorio
4. Vercel detectará automáticamente que es un sitio estático
5. Haz clic en "Deploy"

### Opción 2: Vía Vercel CLI

```bash
# Instala Vercel CLI
npm i -g vercel

# En el directorio del proyecto
vercel
```

### Opción 3: Drag & Drop

1. Ve a [vercel.com](https://vercel.com)
2. Arrastra la carpeta del proyecto al dashboard
3. Vercel desplegará automáticamente

## 📁 Estructura

```
TaskManagerSimple/
├── index.html              # Interfaz HTML moderna con TailwindCSS
├── style.css               # Estilos CSS personalizados
├── vercel.json             # Configuración de deployment en Vercel
├── README.md               # Este archivo
└── js/                     # Módulos JavaScript
    ├── storage.js          # Manejo de localStorage
    ├── auth.js             # Autenticación (login/logout)
    ├── tasks.js            # Gestión de tareas
    ├── projects.js         # Gestión de proyectos
    ├── comments.js         # Sistema de comentarios
    ├── history.js          # Historial de cambios
    ├── notifications.js    # Sistema de notificaciones
    ├── search.js           # Búsqueda avanzada
    ├── reports.js          # Generación de reportes
    └── ui.js               # Funciones de UI e inicialización
```

## 👤 Datos por Defecto

El sistema se inicializa con:
- **Usuarios**: admin/admin, user1/user1, user2/user2
- **Proyectos**: Proyecto Demo, Proyecto Alpha, Proyecto Beta

## ⚠️ Notas Importantes

- Todos los datos se guardan en localStorage del navegador
- Los datos persisten entre sesiones en el mismo navegador
- **Los datos NO se comparten entre usuarios o dispositivos**
- Para limpiar los datos, usa la consola del navegador: `localStorage.clear()`
- Compatible con cualquier navegador moderno (Chrome, Firefox, Safari, Edge)
- Al ser una aplicación client-side, cada usuario tiene sus propios datos locales

## 🎯 Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con glassmorphism y gradientes
- **JavaScript ES6+**: Lógica de la aplicación
- **localStorage**: Almacenamiento persistente en navegador
- **Vercel**: Plataforma de deployment serverless

## 📝 Licencia

Este proyecto es de código abierto y está disponible para uso personal y educativo.
