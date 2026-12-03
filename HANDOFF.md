# Relevo
Estado: ocho salas completas como datos, campaña en tres actos con dos epílogos, selección y avance, pausa, derrota, reinicio, ajustes y diagnóstico. La simulación y los imports pasaron pruebas bajo Node. Un controlador de prueba superó cada sala mediante movimiento, orientación y acciones normales. Vite generó la distribución de producción.

Decisiones: simulación a 120 Hz reales con dt del mundo escalado. Cámara y locomoción en tiempo real. Colisiones por segmentos contra cajas y cilindros. Las esquinas de la cobertura forman el grafo de navegación. Arquitectura instanciada por material. Proyectiles, objetos y fragmentos usan reservas reutilizables. Audio sintetizado por evento. Compilación local sin servicios externos.

La historia, las dos decisiones y los encuentros están en src/levels.js. Cada capítulo tiene una introducción, un hallazgo y un motivo gráfico en src/relief.js. Las pantallas de lectura y de epílogo dejan el reloj detenido. El azul marino de los custodios se define en src/art.js y se reutiliza para los fragmentos en src/combat.js.

Pendiente: probar Pointer Lock, sonido, apariencia y FPS reales en Safari y Chrome sobre MacBook Air M5. El Chromium de la máquina de compilación no pudo abrir su socket de proceso. La métrica de rendimiento en el Mac sigue sin medir.

Prompt de continuación: «Trabaja sobre este proyecto STILLPOINT. Lee README.md, TUNING.md y src/config.js. Conserva los módulos ES, la instalación local, el presupuesto gráfico y el daño de un impacto. Reproduce mi error, verifica la corrección desde la entrada normal y devuélveme solo los archivos afectados, completos y corregidos.»
