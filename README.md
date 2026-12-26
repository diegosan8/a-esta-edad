# Otra ronda

Juegos para jugar con amigos: https://otraronda.vercel.app

- `sala.html`: **¿Qué edad tengo?**, **¿Cuánta plata tengo?** y **¿Quién soy?** Salas por link, cada uno con su celular. Se sincronizan por relays MQTT públicos, con mensajes cifrados; la clave sale del link.
- `personajes.js`: los personajes de ¿Quién soy?, por categoría.
- `cancion.html`: **¿Qué canción es?** Un solo celular, el del DJ. Reproduce listas públicas con el reproductor oficial de YouTube. No guarda música.
- `truco.html` y `generala.html`: **anotadores** para un solo celular. Todo queda guardado en ese teléfono.

Son páginas sueltas, sin servidor propio ni compilación. Cada cambio en `main` se publica solo.
