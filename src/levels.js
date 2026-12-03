// Caja = centro X/Z, ancho, alto, fondo. Agente = X, Z, arma.
export const campaign = {
  name: 'El minuto prestado',
  endings: [
    { action:'Abrir la cinta al público', title:'Frecuencia abierta',
      text:'A las siete, las radios del puerto emiten la orden de apertura. También emiten a Inés cantándole a un hombre que creía que iba a morir. La demolición se suspende ese mismo día. En la cocina, tu hermana te pide que apagues la radio. Por primera vez en nueve años puedes cruzar el cuarto y hacerle caso.' },
    { action:'Ceder la cinta a los seis', title:'Seis firmas',
      text:'Entregas el original a los seis. Tardan once días en acordar el corte. Conservan la orden, tu firma y la hora exacta. La canción de Inés se queda entre quienes estuvieron allí. En la audiencia te toca hablar primero. Antes de entrar oyes dos golpes en la puerta, una pausa y un tercero. Tu hermana ha venido.' }
  ]
};

export const levels = [
  { name:'Umbral', act:'I · La llamada', motif:'bell',
    brief:'Mañana derriban el dique Norte. Has vuelto a buscar la cinta del accidente que se llevó a tu gemela Inés y a otros cinco trabajadores hace nueve años. En recepción sigue colgada su taza. Das un paso. Del interfono sale media sílaba. Das otro y oyes tu nombre.',
    record:'Interfono de guardia',
    discovery:'«Vera, deja de andar un momento». Obedeces y la voz se estira hasta volverse un zumbido. El reloj de la pared lleva nueve años dando las 06:14. Acabas de hacerlo avanzar un segundo.',
    width:16, depth:20, spawn:[0,7], tip:'Da un paso. Suéltalo. Observa el reloj.',
    cover:[[-3,1,2.6,1.12,1.6],[3,-4.6,2.2,1.12,1.5]],
    agents:[[1.8,-1,'gun'],[-4,-5,'hand'],[3.8,-7,'gun']],
    items:[[-1.15,6.2,'core']] },

  { name:'Contrapeso', act:'I · La llamada', motif:'weights', knockSignal:true,
    brief:'Inés conocía las entrañas del dique. Cuando reparaban una polea en extremos opuestos, ustedes hablaban por el cable: dos golpes, una pausa, un tercero. Junto al contrapeso cuelga todavía la llave que usaba para contestarte.',
    record:'Línea de mantenimiento',
    discovery:'Golpeas el cable. Desde la cámara seca llega el tercer golpe y después una carcajada: «Siempre te adelantas, Vera». Una grabación no habría esperado tu respuesta. Vas a tener que sacar a alguien de aquí.',
    width:18, depth:20, spawn:[-5,7], ammo:1, tip:'Un cartucho. Lo demás está en el suelo.',
    cover:[[-2,2,2,2.8,3],[3,-2,2,2.8,3],[-5,-5,2.4,1.1,1.5]],
    agents:[[-5,-1,'hand'],[1,-6,'gun'],[6,2,'gun'],[5,-7,'hand']],
    items:[[-4,6.4,'core'],[-6,5.8,'core'],[0,0,'gun']] },

  { name:'Meridiano', act:'I · La llamada', motif:'clock',
    brief:'El dique podía aislar un minuto de tiempo durante una crecida. Aquí sigues dentro de ese minuto. El reloj de retorno toma como referencia el movimiento de la primera persona que entra desde fuera. Hoy esa persona eres tú.',
    record:'Reloj de retorno',
    discovery:'En un soporte vacío lees «Custodio automático». Los uniformes azul marino que te cierran el paso son carcasas de mantenimiento. Siguen ejecutando la última orden: mantener sellada una cámara que el parte oficial daba por vacía.',
    width:20, depth:22, spawn:[0,8], tip:'Dos flancos. Las columnas cortan la línea de tiro.',
    cover:[[-3,3,1.8,3.7,1.8],[3,3,1.8,3.7,1.8],[-3,-3,1.8,3.7,1.8],
      [3,-3,1.8,3.7,1.8],[0,-6,3,1.15,1.5]],
    agents:[[-6,0,'gun'],[6,0,'gun'],[0,-3,'hand'],[-6,-8,'hand'],[6,-8,'gun']],
    items:[[1,7,'core'],[-6,4,'gun']] },

  { name:'Aforo', act:'II · El parte', motif:'gauge',
    brief:'Las marcas en el muro miden la altura del agua. La pintura sigue intacta, incluso en la raya más baja. Si la crecida nunca entró, ¿por qué cerraron la cámara? El contador mecánico puede decirte cuántos cruzaron.',
    record:'Contador de paso',
    discovery:'Seis entradas. Ninguna salida. El contador está atascado por una ficha de latón con una muesca en forma de luna. Tú se la hiciste a Inés para que pudiera encontrarla en el bolsillo con los guantes puestos.',
    width:22, depth:16, spawn:[-7,5.5], ammo:2, tip:'El murete bajo deja pasar los disparos altos.',
    cover:[[-3,0,5,1.02,1.3],[4,0,4,1.02,1.3],[0,-4,1.4,2.8,2]],
    agents:[[-7,-3,'hand'],[-1,-5.8,'gun'],[7,-4,'gun'],[6.8,4,'hand']],
    items:[[-5.6,5.3,'core'],[3,3,'gun']] },

  { name:'Archivo de turnos', act:'II · El parte', motif:'reels',
    brief:'La copia pública del parte tiene una línea arrancada. El original se conserva aquí, entre tres hileras de cinta. Reconoces tu firma en la caja antes de atreverte a leer la fecha.',
    record:'Ensayo del jueves',
    discovery:'Firmaste «cámara vacía» para un simulacro. La dirección reutilizó aquella hoja el viernes para abrir la compuerta sin detener el turno. Inés activó el aislamiento al oír la sirena. En la cinta se oye tu voz del jueves. Llevas nueve años recordándola como si fuera del viernes.',
    width:18, depth:23, spawn:[0,9], ammo:2, tip:'Las estanterías cortan la visión. Vigila sus extremos.',
    cover:[[-4,0,1.5,2.8,8],[1,-2,1.5,2.8,7],[5,4,1.3,2.8,4]],
    agents:[[-1,-2,'hand'],[-6.8,-6,'gun'],[4,-5,'gun'],[6.8,1,'hand']],
    items:[[-1.3,8,'core'],[-6.5,4.5,'gun']] },

  { name:'Derivación', act:'II · El parte', motif:'circuit',
    brief:'El plano permite alimentar la cámara desde el reloj del puerto. Tendrás que cruzar la galería de relés para acoplarlo. Por el interfono, un desconocido pide que le digas qué día es. Inés corta la línea antes de que contestes.',
    record:'Canal de los seis',
    discovery:'Vuelves a abrir el canal. Dices el año. Alguien pregunta por un niño que ahora tiene diez. Inés te confiesa que lo sabía: veía cambiar la fecha exterior cada vez que un inspector daba un paso en recepción. «No sabía cómo decírselo». Esta vez dejas el micrófono abierto.',
    width:24, depth:18, spawn:[-8,6.5], tip:'Los tabiques alternados abren huecos en lados opuestos.',
    cover:[[-4,2,1.3,3,7],[1,-2,1.3,3,7],[6,2,1.3,3,6]],
    agents:[[-8,-3,'gun'],[-1,4,'hand'],[4,-6,'gun'],[9,-4,'gun'],[8,5,'hand']],
    items:[[-6.8,6.3,'core'],[3.3,4.8,'gun']] },

  { name:'Cámara seca', act:'III · La salida', motif:'windows',
    brief:'Seis ojos de buey dan al refugio. Una mano limpia el vaho del primero. Inés te enseña el mecanismo desde dentro: ellos pueden soltar el cierre, pero alguien tiene que llevar el pulso hasta la esclusa exterior.',
    record:'Acople manual',
    discovery:'Las seis ruedas giran juntas. En el cristal, tu hermana parece más joven que tú. Dejasteis de tener la misma edad en esta sala. Ahora el segundero sigue andando cuando bajas la mano: el reloj del puerto ya sostiene el refugio. Solo falta abrir la salida.',
    width:20, depth:20, spawn:[0,7.8], ammo:2, tip:'El bloque central protege ambos lados. Escoge una salida.',
    cover:[[0,0,5.8,3,4],[-6,-4,2.2,1.1,1.8],[6,-4,2.2,1.1,1.8]],
    agents:[[-5,3,'hand'],[5,3,'hand'],[-6,-7,'gun'],[6,-7,'gun'],[0,-6,'hand']],
    items:[[-1.3,7.3,'core'],[5.3,0,'gun']] },

  { name:'Esclusa cero', act:'III · La salida', motif:'gate',
    brief:'El refugio ya comparte la hora del puerto. En la esclusa, los últimos custodios siguen protegiendo aquella orden de cierre. Tras la puerta te esperan seis personas. En el bolsillo llevas la única cinta con sus voces y la orden original.',
    record:'Apertura exterior',
    discovery:'La puerta se recoge. Salen seis personas a la luz gris del muelle. Inés te devuelve la ficha de la luna y se sienta en el bordillo a quitarse los guantes. Una periodista reconoce el sello de la cinta. Antes de responder, miras a los seis.',
    width:20, depth:24, spawn:[0,9.3], ammo:4, tip:'Cada pórtico tiene un paso lateral. Los custodios también lo usan.',
    cover:[[-3.4,4,4,2.55,1.3],[3.4,4,4,2.55,1.3],[0,-1,4.2,1.1,1.4],
      [-4.8,-5,1.5,3.5,2.3],[4.8,-5,1.5,3.5,2.3]],
    agents:[[0,1.4,'hand'],[-7,-1,'gun'],[7,-1,'gun'],[0,-7.5,'gun'],[3,-8,'hand']],
    items:[[1.4,9,'core'],[-7,4.8,'gun']] }
];
