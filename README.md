# Desafío 3 - Funciones

Ejercicios prácticos sobre transformación y tipología de funciones en JavaScript.

---

## Descripción


- Conversión entre tipos de funciones (declaración, expresión, arrow function)
- Manipulación del DOM con eventos de mouse y teclado
- Separación de responsabilidades HTML / CSS / JS

---

## 📁 Estructura del Proyecto

```
Desafio 3 - Funciones/
├── index.html              # Menú de navegación
├── 1_funcion.js            # Requerimiento 1
├── 1_funcion.html          # Vista del ejercicio 1
├── 2_arrow.js              # Requerimiento 2
├── 2_arrow.html            # Vista del ejercicio 2
├── pintar.html             # Requerimiento 3
├── 4_colores.html          # Requerimiento 4
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        ├── script.js       # Lógica de pintar.html
        └── colores.js      # Lógica de 4_colores.html
```

---

## Requerimientos

### Ejercicio 1 — Función de Expresión `1_funcion.js`

Se transforma una **declaración de función** a una **función de expresión**:

```js
// Antes
function example(a, b, c){
    return a+b+c
}

// Después
const example = function(a, b, c) {
    return a + b + c;
};
```

---

### Ejercicio 2 — Arrow Function `2_arrow.js`

Se transforma una función anónima a una **arrow function de una sola línea**:

```js
// Antes
let suma = function(a, b){
    return a + b
}

// Después
const suma = (a, b) => a + b;
```

---

### Ejercicio 3 — Pintar Elemento `pintar.html` + `assets/js/script.js`

Página con un div que:
- Inicia con color **verde** (valor por defecto de la función)
- Al hacer **clic**, cambia a **amarillo**
- La función recibe el elemento como argumento (sin volver a seleccionarlo dentro)

```js
function pintar(elemento, color = 'green') {
    elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");
pintar(ele);

ele.addEventListener("click", () => {
    pintar(ele, 'yellow');
});
```

---

### Ejercicio 4 — Colores Interactivos `4_colores.html` + `assets/js/colores.js`

Página interactiva con:

- **4 divs** (200×200px) de colores azul, rojo, verde y amarillo con ID único cada uno
- Al hacer **clic** en cualquier div, cambia su color a **negro**
- Un div central (`#key`) que cambia de color al presionar teclas del teclado:

| Tecla | Color del div `#key` |
|-------|----------------------|
| `a`   | Rosado               |
| `s`   | Naranja              |
| `d`   | Celeste              |

- Al presionar `q`, `w` o `e` se **crea dinámicamente** un nuevo div en la página:

| Tecla | Color del nuevo div |
|-------|---------------------|
| `q`   | Morado              |
| `w`   | Gris                |
| `e`   | Café                |

---

## Tecnologías

- HTML5
- CSS3 (variables, flexbox, animaciones)
- JavaScript ES6+ (arrow functions, addEventListener, createElement)
- Google Fonts — Inter

---
