# Otra ronda

Juegos para jugar con amigos: https://otraronda.vercel.app

- `sala.html`: **¿Qué edad tengo?** y **¿Cuánta plata tengo?** Salas por link, cada uno con su celular. Se sincronizan por relays MQTT públicos, con mensajes cifrados; la clave sale del link.
- `cancion.html`: **¿Qué canción es?** Un solo celular, el del DJ. Reproduce listas públicas con el reproductor oficial de YouTube. No guarda música.

Son páginas sueltas, sin servidor propio ni compilación. Cada cambio en `main` se publica solo.
