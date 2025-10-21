# Rick and Morty App

Esta es una aplicación construida con **React** y **TypeScript** que permite explorar personajes de la serie **Rick and Morty**. La aplicación ofrece funcionalidades como la paginación, la búsqueda de personajes y un listado de personajes con detalles básicos.

## 🌐 Vista en vivo

Puedes probar la aplicación en vivo aquí: [https://richiymorty.netlify.app/](https://richiymorty.netlify.app/)

## 🛠️ Tecnologías usadas

- **React**: Biblioteca de JavaScript para construir interfaces de usuario.
- **TypeScript**: Superset de JavaScript que añade tipado estático a las aplicaciones.
- **useState**: Hook para manejar el estado dentro de los componentes funcionales.
- **useEffect**: Hook que permite ejecutar efectos secundarios, como obtener datos desde una API.
- **useRef**: Hook para persistir valores entre renderizados y acceder a elementos del DOM.

## 🔍 Funcionalidades

1. **Listado de Personajes**: Muestra un listado de personajes de la serie **Rick and Morty**.
2. **Búsqueda de Personajes**: Permite filtrar personajes por nombre usando una barra de búsqueda.
3. **Paginación**: Los personajes se cargan en bloques paginados para optimizar el rendimiento y la visualización.

## 🧱 Estructura del Proyecto

### Componentes Principales

- **`App.tsx`**: Componente principal de la aplicación.
- **`Header.tsx`**: Componente de cabecera con el título y la barra de búsqueda.
- **`CharacterList.tsx`**: Componente para mostrar el listado de personajes.
- **`Pagination.tsx`**: Componente para la paginación.

### Hooks Utilizados

- **useState**:
  - Para almacenar el estado de los personajes cargados, la búsqueda y la página actual.
  
  ```tsx
  const [characters, setCharacters] = useState<Character[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
