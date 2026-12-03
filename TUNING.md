# Ajuste de src/config.js
Las velocidades se expresan en metros por segundo. Una duración usa segundos de mundo excepto cuando se indica reloj real.

| Grupo | Parámetros y efecto |
|---|---|
| Bucle | step fija el intervalo real de simulación. maxFrame limita el tiempo real recuperable tras un atasco. pixelRatio limita resolución y consumo. |
| time | floor y ceiling son los extremos de escala. ease controla la rapidez de interpolación. turn determina la respuesta al giro. pulse es la actividad de una acción y decay su disipación en tiempo real. |
| player | speed fija el paso real. eye sitúa la cámara. height y radius forman el cilindro de impacto. mouse convierte píxeles a radianes y pitch limita la mirada vertical. reach es el alcance horizontal para recoger. punch y fistRadius fijan longitud y grosor del golpe. |
| weapon | ammo es la carga inicial salvo excepción en los datos del nivel. dropAmmo carga las armas del suelo. shotDelay separa disparos y lanzamientos. punchDelay separa golpes. throwSpeed impulsa el lanzamiento. gravity acelera caídas. itemRadius ensancha el barrido. recoil fija el retroceso visual y settle su retorno. |
| bullet | speed fija velocidad, radius ensancha el segmento, life limita duración y pool reserva proyectiles simultáneos. |
| enemy | speed mueve al agente. radius y height forman su cilindro. reaction es la espera inicial y tras golpear. stagger escalona los agentes al iniciar. aim dura lo que el aviso previo al fuego. reload es la espera después de disparar. |
| enemy | range limita la distancia de tiro. strike y windup ajustan alcance y aviso del golpe. muzzle es la altura del disparo. stride y swing controlan frecuencia y amplitud de las piernas. clearance separa los nodos de las esquinas. repath regula cuándo recalcular un desvío. |
| Impacto | health es la vida inicial de ambos bandos. damage es el daño de bala, golpe u objeto. Ambos valen uno para muerte inmediata. |
| debris | pool limita fragmentos simultáneos. burst fija fragmentos por baja. life limita duración, spread la dispersión lateral, lift el impulso vertical y spin el giro de restos y objetos arrojados. |
| ui | tipTime dura en segundos de mundo. interval es el intervalo real del HUD y diagnóstico. sense, volume y fov contienen mínimo, máximo, paso y valor inicial. FOV usa grados verticales. |
