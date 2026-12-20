# Mapa del diseño: de Figma a React

Equipo: [número] · Emprendimiento: Beanywood Café · Figma: https://www.figma.com/design/TlAbUNVfs2EgUrj8mWm6K1/Beanywood-Cafe---Home-G2.fig?node-id=0-1&t=ceJuuhUzQbBiuJHU-1

Va en la raíz del repositorio. Se llena **antes de programar** y se actualiza al terminar.

## 1. Pantalla

| Frame de Figma | Componente raíz | Qué ve el cliente (2 líneas) |
|---|---|---|
| `Inicio - Desktop` | `App` | Tienda de café con promo, menú, lo más vendido, regalos, packs con filtro de stock y categorías. El cliente añade productos al carrito y ve el contador en el encabezado. |

## 2. Componentes

Una fila por componente de React. Lo que se repite en Figma (◇ componente con instancias) es un solo componente.

| Componente de Figma (capa) | Componente de React | Props (nombre: tipo) | ¿`children`? | ¿Se repite? | Dueño (integrante) |
|---|---|---|---|---|---|
| `Header` | `Header` | `navItems: string[]`, `cartCount: number` | No | No | Mirley Ñacato |
| `Section` | `Section` | `title: string`, `eyebrow: string` | Sí | Sí (2 usos) | Daniel Guevara |
| `ProductCard` | `ProductCard` | `product: object`, `onAddToCart: function` | No | Sí | Melanie Barrionuevo |
| `StockFilter` | `StockFilter` | `checked: boolean`, `onChange: function` | No | No | Michael Tonato |
| `ProductGrid` | `ProductGrid` | `products: object[]`, `onAddToCart: function` | No | Sí | Michael Tonato |
| `Footer` | `Footer` | `columns: object[]`, `payments: string[]` | No | No | Daniel Guevara |

## 3. Datos y acción principal

| Pregunta | Respuesta |
|---|---|
| ¿Qué ofrece el emprendimiento y en qué archivo de `src/data/` están esos datos? (R1, R3) | Café de especialidad en grano, molido y cápsulas, y packs. Los productos están en `src/data/products.js` (`bestSellers` y `packs`) y los textos de la página en `src/data/home.js`. |
| ¿Qué campo de cada elemento es su `key`? (no el índice) | `id` en los productos (`key={product.id}`); en listas de textos, el propio texto (`key={label}`). |
| ¿Cuál es la acción principal del negocio? (el botón, R4) | Botón «Añadir al carrito» de cada `ProductCard`. |
| ¿Qué cambia en la pantalla después y quién es el dueño de ese dato? | Sube el número del carrito en el `Header` y se actualiza el título de la pestaña. El dueño del dato es `App` (state `cart`). |
| ¿Qué prop de evento sube el aviso (`onAlgo`) y qué otro componente muestra el resultado? | `onAddToCart` (`ProductCard` → `BestSellers`/`ProductGrid` → `App`). El resultado lo muestra `Header` con `cartCount`. |
| ¿Qué parte cambia según los datos (agotado, vacío, sin resultados…)? (R5) | Si `soldOut` es verdadero, la tarjeta muestra «Agotado» y el botón queda desactivado. Si el filtro no deja productos, `ProductGrid` muestra «No hay productos disponibles». |
| ¿Cómo se filtra la lista y con qué control (`aria-pressed`, `select`, `input`)? (R6) | Con una casilla (`input` tipo checkbox) con su `label` unido por `useId` y `htmlFor`. La lista visible se calcula en el render con `filter`, sin guardarla en otro state. |
| ¿Qué efecto tiene la app, cuáles son sus dependencias y si lleva limpieza? (R7) | `useEffect` en `App` que actualiza `document.title` con la cantidad del carrito. Dependencias: `[cartCount]`. No lleva limpieza porque no deja nada en marcha. Además, el carrito se guarda en `localStorage` con `saveCart` y se lee con el inicializador de `useState`. |

## 4. Estilos de la marca (R2)

| Pregunta | Respuesta |
|---|---|
| Colores, tipografías y espaciados de la marca (variable CSS → valor) | Colores: `--brand-red` #c8281f, `--brand-cream` #f6efe2, `--brand-ink` #1e1a17, `--brand-butter` #f2c14e. Tipografías: `--font-display` Bricolage Grotesque, `--font-body` DM Sans, `--font-logo` Shrikhand. Espaciados: `--space-4` a `--space-80`. Todo en `src/index.css`. |
| Qué Auto layout pasa a `flex` y cuál a `grid` | `flex` en `Header`, `Footer`, `SectionHeader`, `ProductGrid` y las filas de botones. `grid` en `ProductGrid` (`auto-fill`, `minmax(260px, 1fr)`), `Categories`, `GiftCard` y `ProductCard`. Se adapta al teléfono con `@media`. |
| Módulo de cada componente y sus clases (por ejemplo `ProductCard.module.css` → `.card`, usado como `className={styles.card}`) | Un `.module.css` por componente, usado como `className={styles.xxx}`: `ProductCard.module.css` → `.card`; `Header.module.css` → `.header`, `.iconButton`, `.count`; `StockFilter.module.css` → `.filter`; `ProductGrid.module.css` → `.grid`, `.empty`. |
| Contraste del texto principal (DevTools) | `--brand-ink` sobre `--brand-cream`: 15,11:1; sobre blanco: 17,28:1. Texto crema sobre rojo de marca: 4,86:1. Todos superan 4,5:1. |

## 5. Revisión con los 8 criterios (al terminar la parte A)

Cada integrante revisa **sus** componentes. «Antes» es lo que tenían (cópienlo literal), «Después» la corrección y el commit.

| # | Criterio | Componente | Antes | Después (commit) |
|---|---|---|---|---|
| 1 | Nombres: PascalCase del negocio, no el nombre de la capa (`Frame23`) | | | |
| 2 | Props: el nombre del dato o un objeto | | | |
| 3 | Pureza: los datos llegan por props | | | |
| 4 | Contenedores y listas: `children`; listas con `map` y `key` estable | `BestSellers`, `ProductGrid`, `Categories` | Cada componente repetía `<section><div className="container">` y `<SectionHeader>` a mano. | Usan `Section` con `children`; mantienen `map` y claves estables. |
| 5 | Semántica: `header`, `main`, `section`, `article`, `button` | | | |
| 6 | ARIA e imágenes: `alt`, nombre accesible, `id` con `useId`, botones repetidos con nombre propio, `aria-pressed` | `Section` | `<section>` no tenía nombre accesible y `<h2>` no estaba asociado mediante `id`. | `Section` usa `useId`, pasa `titleId` a `SectionHeader` y aplica `aria-labelledby` al `<section>`. |
| 7 | Estado y efectos: en su dueño, reemplazado y no mutado; lo que se calcula no se guarda; efectos con dependencias y limpieza | | | |
| 8 | Archivos: un componente por archivo, rutas con `./`, datos en `src/data/`, un `.module.css` por componente | `Section` | La estructura reutilizable estaba repartida en varios componentes. | `Section.jsx` y `Section.module.css` centralizan el contenedor; `SectionHeader` mantiene el título asociado. |
| 6 | ARIA e imágenes: botones repetidos con nombre propio | `ProductCard` | Todos los botones decían «Añadir al carrito» sin nombrar el producto. | El botón recibe `ariaLabel` con el nombre: «Añadir French Vanilla al carrito» (`5cc40d8`). |
| 7 | Estado y efectos: en su dueño | `ProductCard` | `const [added, setAdded] = useState(false)` en el hijo, que no es dueño del dato. | Se quitó el state; el hijo avisa con `onAddToCart` y el dueño es `App` (`0d7856d`). |
| 5 | Semántica: `button` | `Button` | `Button` ignoraba `disabled`, y el producto agotado se podía pulsar. | `Button` pasa `disabled` al `<button>` (`8840f11`). |
| 6 | ARIA e imágenes: contraste | `ProductCard` | `.old { color: var(--neutral-muted); }` daba 4,28:1 sobre el fondo crema. | `color: var(--brand-brown)` da 8,87:1 (`7726906`). |
| 6 | ARIA e imágenes: `id` con `useId` | `StockFilter` | El `<label>` envolvía al `<input>` sin `id` ni `htmlFor`. | El `input` usa un `id` de `useId` y el `<label>` lo une con `htmlFor` (`6a831ff`). |
| 6 | ARIA e imágenes: `aria-live` | `ProductGrid` | El mensaje «No hay productos disponibles» solo se dibujaba con la lista vacía y no tenía `aria-live`. | El `<p>` siempre existe, con `aria-live="polite"`, y solo cambia su texto (`a2cf4cd`). |
| 7 | Estado y efectos: lo que se calcula no se guarda | `ProductGrid` | `visibleProducts` se calcula en el render con `filter`; el único state es `onlyAvailable`. | Sin cambios; revisado. |
| 5 | Semántica: `button` | `Header` | Los iconos de buscar, cuenta y carrito eran `<span aria-label>`, sin rol ni foco con Tab. | Son `<button type="button">` con su `aria-label` (`9439ef8`). |
| 6 | ARIA e imágenes: `aria-live` | `Header` | El contador del carrito cambiaba sin avisar. | El contador tiene `aria-live="polite"` (`9439ef8`). |
| 6 | ARIA e imágenes: foco visible | `Header` | El botón no tenía foco visible ni se había quitado el estilo por defecto. | `.iconButton` con `border: 0`, `background: transparent` y `&:focus-visible` (`0ee267a`). |
