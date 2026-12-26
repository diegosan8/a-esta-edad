# ¿A esta edad puedo…?

Juego: a cada uno le toca algo que todos ven, menos vos. Hay dos modos:

- **La edad:** entre 1 y 105 años.
- **La plata:** el admin elige la moneda y el rango.

En `cancion.html` hay otro juego, **¿Qué canción es?**, para un solo teléfono. Reproduce listas públicas con el reproductor oficial de YouTube, o archivos propios que no se suben. No guarda música.

**Jugar:** https://diegosan8.github.io/a-esta-edad/

- Todo el juego está en `index.html`. No hay servidor propio ni paso de compilación.
- Los celulares se sincronizan por relays MQTT públicos, con los mensajes cifrados. La clave sale del link de la sala.
- Cada cambio en `main` se publica solo con GitHub Pages.
