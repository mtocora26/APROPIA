# Prompt para Claude Code: juegos visuales en Apropia

El archivo `src/ui/aplika-icons.js` ya está en el proyecto. Pega esto en Claude Code:

---

Lee primero cómo están hechos los juegos actuales de Apropia. Quiero que sean visuales y con movimiento, no solo texto y botones.

1. Usa `aplika-icons.js` (funciones `icon(nombre, tamaño)` y `flag(codigo, ancho)`). Son 69 iconos SVG y 3 banderas (uk, us, co). Cada ejercicio puede traer un campo opcional `imagen` con el nombre del icono (por ejemplo "milk", "basket", "coin").
2. Paleta de marca: azul #0b5fc4, acento #f0a000, tinta #0a1033; tipografías Poppins e Inter.
3. Todos los juegos: el icono grande arriba del enunciado, opciones como tarjetas grandes (no botones planos), animación corta al acertar (la tarjeta sube y se marca en verde) y al fallar (vibra y muestra la explicación), barra de progreso, y una cesta o personaje que se llena al acertar. Interfaz en español, tuteo, sin emojis ni exclamaciones de celebración.
4. Mecánicas por juego:
   - ¿Qué es?: arrastrar el envase a su palabra.
   - Cuánto cuesta: etiqueta de precio dibujada y elegir la forma escrita.
   - Some, any, much o many: dos cestas (contable y no contable) y arrastrar el alimento.
   - Arma la frase: fichas de palabras que se arrastran y se ordenan.
   - Pide en la tienda: conversación con globos (clienta y tendero) y respuesta por elegir.
5. Campo `nivel` (1 o 2) por ejercicio; el nivel 1 muestra ayudas, el 2 no.
6. Formato de datos: id, juego, enunciado, opciones, respuesta, etiqueta, explicacion, imagen, nivel. Resumen final por etiqueta: 80% o más Dominio, 50-70% Reforzar con el error repetido.

Primero haz solo el juego "¿Qué es?" y enséñamelo; seguimos con los demás si me gusta.
