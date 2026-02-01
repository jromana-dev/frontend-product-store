# Product Store

Mini aplicación SPA (Single Page Application) desarrollada en **React** como parte de una prueba técnica de frontend. La aplicación permite visualizar un catálogo de productos, acceder al detalle de cada uno y gestionar un carrito de compras.

## 🎯 Características

- 📱 **Listado de productos (PLP)**: Visualiza todos los productos disponibles en una galería responsive
- 🔍 **Búsqueda y filtrado avanzado**: Busca por nombre/marca y filtra por rango de precio
- 📋 **Detalle del producto (PDP)**: Visualiza información completa del producto
- 🛍️ **Carrito de compras**: Gestiona items, cantidades y persistencia en localStorage
- 🎨 **Diseño moderno**: Interfaz limpia con animaciones y efectos visuales
- 📱 **Responsive**: Optimizado para diferentes tamaños de pantalla
- ⬆️ **Botón volver arriba**: Acceso rápido al inicio de la página

## 🛠️ Tecnologías

- **React** 19.2.0 - Librería UI
- **React Router DOM** 7.13.0 - Enrutamiento
- **Vite** 7.2.4 - Build tool
- **JavaScript ES6+**
- **CSS3** con animaciones
- **ESLint** - Linting de código

## 📋 Requisitos

- **Node.js** >= 18
- **npm** >= 9

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/jromana-dev/frontend-product-store.git

# Entrar en el directorio
cd frontend-product-store

# Instalar dependencias
npm install
```

## 📖 Scripts disponibles

### `npm run dev` - START (Modo desarrollo)
Inicia el servidor de desarrollo con hot reload
```bash
npm run dev
```
Abre [http://localhost:5173](http://localhost:5173) en el navegador

### `npm run build` - BUILD (Compilación producción)
Compila la aplicación para producción
```bash
npm run build
```
Los archivos optimizados se generan en la carpeta `dist/`

### `npm run test` - TEST (Lanzamiento de tests)
Ejecuta los tests unitarios con Vitest
```bash
npm run test
```

### `npm run test:ui` (Adicional)
Ejecuta los tests con una interfaz visual interactiva
```bash
npm run test:ui
```

### `npm run lint` - LINT (Comprobación de código)
Verifica la calidad del código con ESLint
```bash
npm run lint
```

### `npm run preview` (Adicional)
Previsualiza la build de producción localmente
```bash
npm run preview
```

## 📁 Estructura del proyecto

```
src/
├── components/           # Componentes reutilizables
│   ├── Header/          # Encabezado con navegación
│   ├── SearchBar/       # Búsqueda y filtrado
│   ├── ProductItem/     # Tarjeta de producto
│   ├── ProductImage/    # Imagen del producto
│   ├── ProductActions/  # Controles de compra
│   ├── ProductDescription/ # Descripción del producto
│   ├── MiniCart/        # Carrito desplegable
│   └── ScrollToTop/     # Botón volver arriba
├── pages/               # Páginas (rutas)
│   ├── ProductListPage/ # Listado de productos
│   └── ProductDetailPage/ # Detalle del producto
├── context/             # Context API
│   └── CartContext.jsx  # Estado global del carrito
├── api/                 # Llamadas a API
│   ├── productApi.js    # Productos
│   └── cartApi.js       # Carrito
├── hooks/               # Hooks personalizados
│   └── useCachedFetch.js # Cache inteligente
├── utils/               # Utilidades
│   ├── cache.js         # Gestión de caché
│   ├── formatters.js    # Formateadores
├── router/
│   └── AppRouter.jsx    # Configuración de rutas
├── App.jsx              # Componente raíz
└── main.jsx             # Entry point
```

## 🎨 Características visuales

- **Gradiente principal**: #667eea a #764ba2
- **Paleta de colores**: Tonos suaves con acentos en verde (#2ed573) y rojo (#ff6b6b)
- **Animaciones suaves**: Transiciones y efectos de hover en componentes
- **Efectos de partículas**: Animación al agregar productos al carrito
- **Iconografía personalizada**: Logo "PS" con gradiente en el header

## 🧪 Testing

El proyecto utiliza **Vitest** con **React Testing Library** para pruebas unitarias.

### Ejecutar tests
```bash
npm run test
```

### Tests disponibles
- `Header.test.jsx` - Tests del componente Header
- `formatters.test.js` - Tests de las funciones formateadoras
- `cache.test.js` - Tests de la gestión del caché

### Escribir nuevos tests
1. Crea archivos `.test.js` o `.test.jsx` en el mismo directorio que el componente
2. Utiliza Vitest y React Testing Library:
```javascript
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

describe('MyComponent', () => {
  it('debería renderizar correctamente', () => {
    render(<MyComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

## 💾 Persistencia de datos

- El carrito se guarda automáticamente en **localStorage**
- Los productos se cachean después de la primera carga
- La información persiste entre sesiones

## 🔗 API Integration

La aplicación se integra con una API externa para obtener:
- Listado de productos (`GET /products`)
- Detalle del producto (`GET /products/:id`)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👤 Autor

Frontend Product Store - Prueba técnica - Javier Romana López

---

**Última actualización**: Febrero 2026

## Descripción
La aplicación permite visualizar un listado de productos, acceder al detalle de cada uno y añadir productos a la cesta, integrándose con un API externo.

## Tecnologías
- React
- Vite
- JavaScript (ES6)

## Requisitos
- Node.js >= 18
- npm

## Instalación y ejecución

```bash
npm install
npm run dev

## Scripts disponibles
- `dev`: START – modo desarrollo
- `build`: BUILD – compilación para modo producción
- `test`: TEST – lanzamiento de tests
- `lint`: LINT – comprobación de código