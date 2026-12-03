<div align="center">
  <h1>STILLPOINT</h1>
  <p><strong>EL MINUTO PRESTADO</strong></p>
  <p><em>El dique guarda un minuto. Tú decides cuánto dura.</em></p>
  <p><code>8 SALAS</code> &nbsp;·&nbsp; <code>3 ACTOS</code> &nbsp;·&nbsp; <code>2 FINALES</code>&nbsp;·&nbsp; <code>VIBECODE</code>&nbsp;·&nbsp; <code>PROMPT-MADE</code></p>
  <img src="docs/stillpoint-cover.svg" alt="STILLPOINT: un reloj detenido sobre la silueta del dique Norte, atravesado por una aguja roja." width="100%">
</div>

<br>

> **MUÉVETE. EL MUNDO CORRE.**
>
> **DETENTE. EL MUNDO CASI SE DETIENE.**
>
> La simulación cae al **3 %** cuando sueltas los controles. Un impacto basta.

---

## Un minuto. Seis voces. Ninguna salida.

La víspera de la demolición del dique Norte, Vera vuelve al lugar donde desaparecieron su hermana Inés y otros cinco trabajadores. Queda una cinta: un registro imposible, atrapado en el minuto del accidente.

En **STILLPOINT**, el tiempo no es un cronómetro al margen de la acción: **es la consecuencia de la acción**. Avanza, gira, dispara. El mundo acelera contigo. Suelta los controles y tendrás un instante para leer el peligro, encontrar una ruta o decidir si vale la pena moverse.

Cada encuentro es un pulso entre dos riesgos: esperar demasiado o dar un paso de más.

## El dique, acto por acto

| I · La llamada | II · El parte | III · La salida |
|---|---|---|
| Umbral | Aforo | Cámara seca |
| Contrapeso | Archivo de turnos | Esclusa cero |
| Meridiano | Derivación |  |

Despeja cada sala para descubrir qué ocurrió. Cuando termine el último encuentro, el destino de la cinta —y de sus voces— queda en tus manos. Hay **dos finales**.

Puedes elegir cualquier capítulo desde el selector. No hay guardado automático entre sesiones: si regresas más tarde, elige la sala donde quieras continuar.

## Entra al dique

**Necesitas:** Node.js **20.19+** de la rama 20, o **22.12+**; y un navegador compatible con **WebGL 2** y Pointer Lock.

```sh
cd STILLPOINT
npm ci
npm run dev
```

Abre [127.0.0.1:5173](http://127.0.0.1:5173) y pulsa **Entrar a la sala**. Para jugar, haz clic en la página cuando el navegador solicite capturar el ratón.

### Ejecutar la versión de producción

Desde la carpeta del proyecto, después de instalar las dependencias:

```sh
npm run build
npm run play
```

Abre [127.0.0.1:4173](http://127.0.0.1:4173). La compilación queda en `dist/`; durante la partida no hay telemetría, fuentes externas ni descargas. Ambos servidores se enlazan solo a tu equipo. `Ctrl+C` los detiene.

`npm ci` instala las versiones exactas de [`package-lock.json`](package-lock.json). La caché de npm se guarda en `.npm-cache/` y los archivos locales generados están excluidos por [`.gitignore`](.gitignore).

## Manual de supervivencia

| Control | Acción |
|---|---|
| `W` `A` `S` `D` | Moverse |
| Ratón | Mirar |
| Clic izquierdo | Disparar o atacar con lo que llevas |
| `F` | Golpear |
| `E` | Recoger lo que está cerca; el objeto anterior queda en el suelo |
| `Q` | Lanzar el objeto equipado |
| `R` | Reiniciar el encuentro |
| `P` / `Esc` | Pausar; `Esc` también libera el ratón |
| `F3` | Mostrar u ocultar el diagnóstico |

Las armas que encuentres pueden tener munición. Desde **Ajustes** puedes cambiar sensibilidad, volumen y campo visual. Cambiar de pestaña pausa la partida.

## Si el dique no responde

- **Pantalla sin escena:** comprueba que WebGL 2 y la aceleración gráfica estén habilitados.
- **Ratón sin capturar:** pulsa **Reanudar** dentro de la página. `Esc` libera Pointer Lock.
- **Puerto ocupado:** detén la instancia anterior con `Ctrl+C`.
- **Disparo bloqueado:** revisa la munición y la cadencia. El enfriamiento también sigue el reloj del mundo.

## Bajo la superficie

| Módulo | Qué guarda |
|---|---|
| [`src/levels.js`](src/levels.js) | La historia, las ocho salas y los dos finales |
| [`src/time.js`](src/time.js) · [`src/config.js`](src/config.js) | El reloj y sus parámetros |
| [`src/main.js`](src/main.js) | El bucle, los controles y los estados de juego |
| [`src/combat.js`](src/combat.js) | Encuentros y combate |
| [`src/art.js`](src/art.js) · [`src/relief.js`](src/relief.js) | Escena, arte y motivos visuales |
| [`src/audio.js`](src/audio.js) | Audio sintetizado |
| [`TUNING.md`](TUNING.md) | Guía para ajustar la simulación |

Módulos ES, [Three.js](https://threejs.org/) y [Vite](https://vite.dev/). Sin servicios de juego ni backend: el dique entero vive en tu navegador.

<div align="center">
  <sub>NO CORRAS PARA GANAR TIEMPO. CORRE PORQUE EL TIEMPO YA TE ENCONTRÓ.</sub>
</div>
