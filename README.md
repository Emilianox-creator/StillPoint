# STILLPOINT
Campaña «El minuto prestado». Ocho salas de combate en primera persona. Tu movimiento, giro y acciones aceleran el mundo. Al soltar los controles, la simulación baja al 3 %. Un impacto elimina a cualquier agente o al jugador.

## La campaña
Vera vuelve al dique donde desapareció su hermana hace nueve años. Entra en Umbral para empezar la historia, lee el hallazgo al despejar cada sala y pulsa Continuar para abrir el siguiente capítulo. La lectura se hace con la simulación detenida. Tras la última sala, elige el destino de la cinta para leer tu epílogo.

El selector permite volver directamente a cualquier capítulo. Si cierras la página, puedes retomar la campaña eligiendo la sala que recuerdes. Los custodios y sus fragmentos son azul marino. El destello ámbar anuncia su ataque.

## Actualizar desde la edición de tres salas
Con el servidor detenido, copia la carpeta src y el nuevo index.html encima de los de tu proyecto instalado. Ejecuta `npm run build` y `npm run play`. La actualización usa exactamente las mismas dependencias.

## Instalación y arranque
Clona el repositorio o descomprime el ZIP. Abre Terminal dentro de STILLPOINT, junto a package.json. Requiere Node 20.19+ de la rama 20, o Node 22.12+ según el campo engines. Se verificó con Node 24.22.3.
1. Comprueba las herramientas con `node -v` y `npm -v`.
2. Ejecuta `mkdir -p .tmp` y después `export TMPDIR="$PWD/.tmp"` para usar temporales locales en esa terminal.
3. Ejecuta `npm ci` para instalar las dependencias exactas de `package-lock.json`. El comando usa el registro oficial de npm y crea `node_modules`.
4. Ejecuta `npm run build` y luego `npm run play`. Abre http://127.0.0.1:4173. Puedes desconectar internet. Ctrl+C detiene el servidor.
5. Para editar con recarga automática, ejecuta `npm run dev` y abre http://127.0.0.1:5173.

Los dos servidores exigen su puerto y escuchan en loopback. La versión compilada carga todo al abrir la página. No hay telemetría, fuentes externas ni descargas durante la partida. `.npmrc` guarda la caché de npm dentro del proyecto y desactiva los scripts de instalación; `.gitignore` evita incluir esa caché y los archivos generados en Git. Los ajustes duran mientras la página esté abierta.

## Controles
WASD mueve. Mouse mira. Clic dispara o golpea con las manos o el núcleo. F siempre golpea. E recoge el objeto más cercano al alcance y deja el anterior en su sitio. Q lanza el objeto equipado. Recupera las armas del suelo para conseguir munición. R reinicia, P o Esc pausa, F3 alterna diagnóstico (Fn+F3 según tu teclado). Cambiar de pestaña pausa la partida.

## Problemas comunes
- Mouse libre. Pulsa Reanudar dentro de la pestaña. Esc libera el mouse.
- Pantalla sin 3D. Comprueba WebGL 2 y la aceleración gráfica del navegador.
- Puerto ocupado. Detén la instancia previa con Ctrl+C. Usa la URL del modo elegido.
- Disparo bloqueado. Revisa munición y cadencia. El enfriamiento también avanza con el reloj del mundo.
