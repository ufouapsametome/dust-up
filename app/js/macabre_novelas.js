/* Dust-Up: the eleven telenovelas, cutaway gags 50 to 60. One for each of eleven levels in Total Rectall, Nice Package and The Shag Lodge.
 * Little soap operas in Spanish: a cheating husband, an ungrateful child, a meddling mother-in-law. Domestic matters, high drama, no blood, and nothing to do with the level they interrupt.
 * Every panel is a painted picture (macabre_art.js). The words a player reads are here (captions) and there (balloons and bursts); they are Spanish on purpose and are not translated in the game.
 * What draw() does below is only what shows if a picture is missing: the cast standing in a row, and whoever speaks with a balloon.
 * This file adds to the list that macabre_stories.js makes, so it loads after that one and before macabre_player.js. Which level each one lives in is HOME in macabre_player.js, as for the other 49.
 * A full account of each, in English, is in the package they came with ("Dust-Up telenovelas").
 * 9.6: no word was changed. Sixteen panels got a longer dur: the time they had in 9.5, where the caption took longer to read than the dur written here (see macabre_stories.js). */
(function () {
  'use strict';
  /* the stand-in picture: cast is [[is a bunny, color], ...], says is [[who, words], ...] */
  const stand = (cast, says, bang) => function (g, t, W, H, A) {
    const n = cast.length, gap = Math.min(190, 760 / n), x0 = 480 - gap * (n - 1) / 2, talk = new Set(says.map(s => s[0]));
    cast.forEach(([bunny, color], i) => { const x = x0 + i * gap, y = 330 - (talk.has(i) ? Math.abs(Math.sin(t * 6)) * 10 : 0);
      if (bunny) A.drawBunny(g, x, y, 44, { style: 'native', color, mood: talk.has(i) ? 'eek' : 'sad' }); else A.drawBot(g, x, y, 84, 62, { style: 'native', color, face: talk.has(i) ? 'eek' : 'idle' }); });
    says.slice(0, 2).forEach(([i, words], k) => { const x = x0 + i * gap; A.drawBalloon(g, k ? 700 : 260, k ? 170 : 130, words, x, 270, 'comic'); });
    if (bang) A.drawSfxBurst(g, 480, 90, bang, '#ffe838', '#7a2a8c', 0.9);
  };
  const NOVELAS = [
    /* 50. LAS DOS TROFEOS (7 panels | Frida Kahlo, oil on tin | tr25, launch) */
    {
      id: 'mac_50', title: 'Las Dos Trofeos', style: 'native', music: 'mac_50', trigger: 'launch', novela: true,
      synopsis: 'The Two Trophies. Plutarco keeps one wife in the living room and an identical one in the kitchen. Somebody leaves the door open. In Spanish. Frida Kahlo, oil on tin.',
      panels: [
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Dos trofeos en la repisa… y un solo corazón de lata ♪',
          draw: stand([[0, '#6f7a8c'], [0, '#f7b3c6']], []) },
        { dur: 4.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Plutarco tenía una esposa en la sala.',
          draw: stand([[0, '#6f7a8c'], [0, '#f7b3c6']], []) },
        { dur: 4.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Y otra, idéntica, en la cocina.',
          draw: stand([[0, '#6f7a8c'], [0, '#f7b3c6']], []) },
        { dur: 4.6, bg: 'default', sfx: 'scream', shake: 8,
          caption: 'Hasta que un día, alguien dejó la puerta abierta.',
          draw: stand([[0, '#6f7a8c'], [0, '#f7b3c6']], [[1, '¿¡TÚ!?'], [1, '¿¡TÚ!?']]) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Plutarco buscó las palabras exactas.',
          draw: stand([[0, '#6f7a8c'], [0, '#f7b3c6']], [[0, 'Puedo explicarlo: estaban al dos por uno.']]) },
        { dur: 4.4, bg: 'default', sfx: 'splat', shake: 10,
          caption: 'Y las encontró. Eran las palabras equivocadas.',
          draw: stand([[0, '#6f7a8c'], [0, '#f7b3c6']], [], '¡SPLASH!') },
        { dur: 5, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: aparece una tercera.',
          draw: stand([[0, '#6f7a8c'], [0, '#f7b3c6']], []) }
      ]
    },

    /* 51. LA SUEGRA (7 panels | Alebrijes (carved, painted wooden figures from Oaxaca) | tr29, out) */
    {
      id: 'mac_51', title: 'La Suegra', style: 'native', music: 'mac_51', trigger: 'out', novela: true,
      synopsis: 'The Mother-in-Law. Doña Perfecta comes for the weekend with fourteen suitcases, runs a white glove along the shelf of a family of dust bunnies, and finds it clean. Unforgivable. In Spanish. Alebrijes (carved, painted wooden figures from Oaxaca).',
      panels: [
        { dur: 4.5, bg: 'default', sfx: null, shake: 0,
          caption: '♪ ¡Ya llegó, ya llegó la suegra! Dice que viene unos días ♪',
          draw: stand([[0, '#2fa7a0'], [1, '#2fb7a3'], [1, '#b9a7c9'], [0, '#5c4a7a'], [0, '#e8704a']], []) },
        { dur: 5.1, bg: 'default', sfx: null, shake: 0,
          caption: 'Doña Perfecta llegó «solo por el fin de semana». Con catorce maletas.',
          draw: stand([[0, '#2fa7a0'], [1, '#2fb7a3'], [1, '#b9a7c9'], [0, '#5c4a7a'], [0, '#e8704a']], []) },
        { dur: 4.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Lo primero fue la prueba del guante blanco.',
          draw: stand([[0, '#2fa7a0'], [1, '#2fb7a3'], [1, '#b9a7c9'], [0, '#5c4a7a'], [0, '#e8704a']], []) },
        { dur: 4.8, bg: 'default', sfx: 'scream', shake: 8,
          caption: 'El guante salió limpio. Imperdonable.',
          draw: stand([[0, '#2fa7a0'], [1, '#2fb7a3'], [1, '#b9a7c9'], [0, '#5c4a7a'], [0, '#e8704a']], [[0, '¡Ni una mota de polvo! ¿Y tú te dices pelusa?']]) },
        { dur: 5.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Quique, como siempre, no dijo nada útil.',
          draw: stand([[0, '#2fa7a0'], [1, '#2fb7a3'], [1, '#b9a7c9'], [0, '#5c4a7a'], [0, '#e8704a']], [[1, 'Mamá, por favor…'], [0, 'A mi hijo lo eduqué entre el polvo, como Dios manda.']]) },
        { dur: 5.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Esa noche, Doña Perfecta tomó la recámara principal. Y el control remoto.',
          draw: stand([[0, '#2fa7a0'], [1, '#2fb7a3'], [1, '#b9a7c9'], [0, '#5c4a7a'], [0, '#e8704a']], []) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… El fin de semana ya lleva once años.',
          draw: stand([[0, '#2fa7a0'], [1, '#2fb7a3'], [1, '#b9a7c9'], [0, '#5c4a7a'], [0, '#e8704a']], []) }
      ]
    },

    /* 52. LÁGRIMAS DE TERCIOPELO (8 panels | Velvet marionettes | tr34, load) */
    {
      id: 'mac_52', title: 'Lágrimas de Terciopelo', style: 'native', music: 'mac_52', trigger: 'load', novela: true,
      synopsis: 'Velvet Tears. Rebeca is finally getting married. Somebody objects: the bride and groom are brother and sister. So is the priest. So is the cake. In Spanish. Velvet marionettes.',
      panels: [
        { dur: 4.7, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Lloro, lloro en terciopelo… mi rímel no es a prueba de amor ♪',
          draw: stand([[1, '#f3e6cf'], [0, '#dfe3ea'], [0, '#e8704a'], [0, '#e8704a'], [0, '#6f7a8c']], []) },
        { dur: 4.5, bg: 'default', sfx: null, shake: 0,
          caption: 'Rebeca y Escobedo por fin se casaban. Nada podía salir mal.',
          draw: stand([[1, '#f3e6cf'], [0, '#dfe3ea'], [0, '#e8704a'], [0, '#e8704a'], [0, '#6f7a8c']], []) },
        { dur: 4, bg: 'default', sfx: 'crash', shake: 14, flash: '#ffffff',
          caption: 'Algo salió mal.',
          draw: stand([[1, '#f3e6cf'], [0, '#dfe3ea'], [0, '#e8704a'], [0, '#e8704a'], [0, '#6f7a8c']], [[4, '¡YO ME OPONGO!']]) },
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Un secreto guardado veinte años en un cajón.',
          draw: stand([[1, '#f3e6cf'], [0, '#dfe3ea'], [0, '#e8704a'], [0, '#e8704a'], [0, '#6f7a8c']], [[4, '¡No pueden casarse! ¡Son hermanos!']]) },
        { dur: 5, bg: 'default', sfx: null, shake: 0,
          caption: 'Hubo un silencio incómodo.',
          draw: stand([[1, '#f3e6cf'], [0, '#dfe3ea'], [0, '#e8704a'], [0, '#e8704a'], [0, '#6f7a8c']], [[0, '¿Una pelusa y una aspiradora?'], [4, 'Medios hermanos.']]) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Entonces habló el padre.',
          draw: stand([[1, '#f3e6cf'], [0, '#dfe3ea'], [0, '#e8704a'], [0, '#e8704a'], [0, '#6f7a8c']], [[2, 'Yo… también soy su hermano.'], [3, 'Y yo.']]) },
        { dur: 4.4, bg: 'default', sfx: 'scream', shake: 8,
          caption: 'Y el organista. Y el pastel. Y la paloma.',
          draw: stand([[1, '#f3e6cf'], [0, '#dfe3ea'], [0, '#e8704a'], [0, '#e8704a'], [0, '#6f7a8c']], [], '¡Y YO!') },
        { dur: 5.1, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: ¿de quién es hermano el florero?',
          draw: stand([[1, '#f3e6cf'], [0, '#dfe3ea'], [0, '#e8704a'], [0, '#e8704a'], [0, '#6f7a8c']], []) }
      ]
    },

    /* 53. EL TESTAMENTO (7 panels | An Aztec and Mixtec painted codex | tr40, launch) */
    {
      id: 'mac_53', title: 'El Testamento', style: 'native', music: 'mac_53', trigger: 'launch', novela: true,
      synopsis: 'The Will. The family gathers to hear Don Gobernador’s will. He is not dead; he just wants to see their faces. He leaves everything to the lint under the sofa. In Spanish. An Aztec and Mixtec painted codex.',
      panels: [
        { dur: 4.2, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Todo lo que tengo, todo… no es para ustedes, no ♪',
          draw: stand([[0, '#d9a63c'], [0, '#2fa7a0'], [0, '#6f7a8c'], [0, '#f08a1e'], [0, '#f7b3c6'], [1, '#5b6a86']], []) },
        { dur: 5, bg: 'default', sfx: null, shake: 0,
          caption: 'La familia se reunió para escuchar el testamento de Don Gobernador.',
          draw: stand([[0, '#d9a63c'], [0, '#2fa7a0'], [0, '#6f7a8c'], [0, '#f08a1e'], [0, '#f7b3c6'], [1, '#5b6a86']], []) },
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Don Gobernador también asistió.',
          draw: stand([[0, '#d9a63c'], [0, '#2fa7a0'], [0, '#6f7a8c'], [0, '#f08a1e'], [0, '#f7b3c6'], [1, '#5b6a86']], [[0, 'No estoy muerto. Solo quería verles las caras.']]) },
        { dur: 5.9, bg: 'default', sfx: null, shake: 0,
          caption: 'A Plutarco, un calcetín. A Taladro, una pila usada. A su esposa, un cupón vencido.',
          draw: stand([[0, '#d9a63c'], [0, '#2fa7a0'], [0, '#6f7a8c'], [0, '#f08a1e'], [0, '#f7b3c6'], [1, '#5b6a86']], []) },
        { dur: 4.8, bg: 'default', sfx: 'gavel', shake: 8,
          caption: 'Faltaba la última línea.',
          draw: stand([[0, '#d9a63c'], [0, '#2fa7a0'], [0, '#6f7a8c'], [0, '#f08a1e'], [0, '#f7b3c6'], [1, '#5b6a86']], [[1, '«Y todo lo demás… a la pelusa que vive debajo del sofá.»']], '¿¡QUÉ!?') },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Chucho llevaba cuarenta años ahí abajo. Esperando.',
          draw: stand([[0, '#d9a63c'], [0, '#2fa7a0'], [0, '#6f7a8c'], [0, '#f08a1e'], [0, '#f7b3c6'], [1, '#5b6a86']], []) },
        { dur: 5.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: la pelusa exige una prueba de ADN.',
          draw: stand([[0, '#d9a63c'], [0, '#2fa7a0'], [0, '#6f7a8c'], [0, '#f08a1e'], [0, '#f7b3c6'], [1, '#5b6a86']], []) }
      ]
    },

    /* 54. LA CARTA (7 panels | Lotería cards | dnc7, load) */
    {
      id: 'mac_54', title: 'La Carta', style: 'native', music: 'mac_54', trigger: 'load', novela: true,
      synopsis: 'The Letter. Doña Minita has waited at the window for forty years for a letter from the love of her life. It finally comes. The mailman has not had breakfast. In Spanish. Lotería cards.',
      panels: [
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Cuarenta años en la ventana… esperando al cartero ♪',
          draw: stand([[1, '#6a55b8'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], []) },
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Y un martes cualquiera… llegó.',
          draw: stand([[1, '#6a55b8'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], []) },
        { dur: 5, bg: 'default', sfx: null, shake: 0,
          caption: 'Doña Minita esperó cuarenta años esa carta de su gran amor.',
          draw: stand([[1, '#6a55b8'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], [[1, '¡Es su letra! Léamela, joven, que no traigo mis lentes.']]) },
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Pero Mordisco no había desayunado.',
          draw: stand([[1, '#6a55b8'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], []) },
        { dur: 4.8, bg: 'default', sfx: 'raspberry', shake: 8,
          caption: 'Cuarenta años de espera. Tres segundos de masticar.',
          draw: stand([[1, '#6a55b8'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], [], '¡GLUP!') },
        { dur: 5, bg: 'default', sfx: null, shake: 0,
          caption: 'Ella solo quería saber una cosa.',
          draw: stand([[1, '#6a55b8'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], [[1, '¿Qué decía?'], [0, 'Sabía a arrepentimiento. Y a pegamento.']]) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: llega un paquete.',
          draw: stand([[1, '#6a55b8'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], []) }
      ]
    },

    /* 55. EL HIJO DEL PLOMERO (7 panels | Talavera tile mural | dss10, boss) */
    {
      id: 'mac_55', title: 'El Hijo del Plomero', style: 'native', music: 'mac_55', trigger: 'boss', novela: true,
      synopsis: 'The Plumber’s Son. Segundo tells his mother he wants to be a plumber. She drops the casserole. Then the plumber comes to unclog the sink, and he has the boy’s goggles. In Spanish. Talavera tile mural.',
      panels: [
        { dur: 4.2, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Madre solo hay una… plomeros hubo varios ♪',
          draw: stand([[1, '#f08a32'], [1, '#b9a7c9'], [0, '#3f6fb0'], [1, '#5b6a86']], []) },
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Segundo eligió el peor momento: la hora de la comida.',
          draw: stand([[1, '#f08a32'], [1, '#b9a7c9'], [0, '#3f6fb0'], [1, '#5b6a86']], [[0, 'Mamá… quiero ser plomero.']]) },
        { dur: 4.4, bg: 'default', sfx: 'crash', shake: 16,
          caption: 'A su madre se le cayó la cazuela.',
          draw: stand([[1, '#f08a32'], [1, '#b9a7c9'], [0, '#3f6fb0'], [1, '#5b6a86']], [[1, '¡Plomero NO! ¡Cualquier cosa menos plomero!']], '¡CRASH!') },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Veinte años de sacrificios, tirados al caño.',
          draw: stand([[1, '#f08a32'], [1, '#b9a7c9'], [0, '#3f6fb0'], [1, '#5b6a86']], [[1, '¡Te di estudios! ¡Te di gafas!']]) },
        { dur: 4.8, bg: 'default', sfx: 'gavel', shake: 0,
          caption: 'Entonces tocaron a la puerta. Venían a destapar el fregadero.',
          draw: stand([[1, '#f08a32'], [1, '#b9a7c9'], [0, '#3f6fb0'], [1, '#5b6a86']], []) },
        { dur: 5.2, bg: 'default', sfx: 'scream', shake: 8,
          caption: 'Hay cosas que una madre calla… hasta que se tapa el fregadero.',
          draw: stand([[1, '#f08a32'], [1, '#b9a7c9'], [0, '#3f6fb0'], [1, '#5b6a86']], [[2, 'Señora… ese muchacho tiene mis gafas.'], [0, '¿¡Papá!?']]) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: llega el electricista.',
          draw: stand([[1, '#f08a32'], [1, '#b9a7c9'], [0, '#3f6fb0'], [1, '#5b6a86']], [[3, '¿Y yo de quién soy?']]) }
      ]
    },

    /* 56. NO QUIERO SER ASPIRADORA (7 panels | Claymation | dlp9, out) */
    {
      id: 'mac_56', title: 'No Quiero Ser Aspiradora', style: 'native', music: 'mac_56', trigger: 'out', novela: true,
      synopsis: 'I Don’t Want to Be a Vacuum Cleaner. Sunday dinner. Minito stands on his chair and tells four generations of vacuum cleaners that he wants to be a blender. In Spanish. Claymation.',
      panels: [
        { dur: 4.5, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Cuatro generaciones aspirando… ¿y tú me sales con esto? ♪',
          draw: stand([[0, '#e8704a'], [0, '#5c4a7a'], [0, '#dfe3ea'], [0, '#e8704a']], []) },
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: 'Era domingo. Había mole. Minito tenía algo que decir.',
          draw: stand([[0, '#e8704a'], [0, '#5c4a7a'], [0, '#dfe3ea'], [0, '#e8704a']], []) },
        { dur: 4.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Lo dijo así, sin anestesia.',
          draw: stand([[0, '#e8704a'], [0, '#5c4a7a'], [0, '#dfe3ea'], [0, '#e8704a']], [[0, 'Papá, mamá… no quiero ser aspiradora.']]) },
        { dur: 4.4, bg: 'default', sfx: 'crash', shake: 14,
          caption: 'A su madre se le cayó el mole. A su padre, el alma.',
          draw: stand([[0, '#e8704a'], [0, '#5c4a7a'], [0, '#dfe3ea'], [0, '#e8704a']], [], '¡NO!') },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Don Maximiliano señaló el retrato del bisabuelo.',
          draw: stand([[0, '#e8704a'], [0, '#5c4a7a'], [0, '#dfe3ea'], [0, '#e8704a']], [[1, '¡En esta familia hemos aspirado cuatro generaciones!']]) },
        { dur: 4.8, bg: 'default', sfx: 'scream', shake: 10, flash: '#ffffff',
          caption: 'Y entonces dijo lo imperdonable.',
          draw: stand([[0, '#e8704a'], [0, '#5c4a7a'], [0, '#dfe3ea'], [0, '#e8704a']], [[0, 'Quiero ser… ¡licuadora!']]) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: Minito hace un licuado.',
          draw: stand([[0, '#e8704a'], [0, '#5c4a7a'], [0, '#dfe3ea'], [0, '#e8704a']], [[1, 'Para mí, tú ya no eres mi electrodoméstico.']]) }
      ]
    },

    /* 57. EL GEMELO MALVADO (7 panels | Picasso, the cubist portraits | ddm6, out) */
    {
      id: 'mac_57', title: 'El Gemelo Malvado', style: 'native', music: 'mac_57', trigger: 'out', novela: true,
      synopsis: 'The Evil Twin. María Pelusa is happy with her husband, Minito. Then her husband, Minito, comes home again. Then a third time. In Spanish. Picasso, the cubist portraits.',
      panels: [
        { dur: 4.2, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Misma antena, mismo foco… distinto corazón ♪',
          draw: stand([[1, '#b9a7c9'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], []) },
        { dur: 4.4, bg: 'default', sfx: null, shake: 0,
          caption: 'María Pelusa era feliz con su esposo, Minito.',
          draw: stand([[1, '#b9a7c9'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], [[1, '¡Ya llegué, mi amor!']]) },
        { dur: 4.6, bg: 'default', sfx: 'gavel', shake: 0,
          caption: 'Hasta que su esposo, Minito, llegó otra vez.',
          draw: stand([[1, '#b9a7c9'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], [[1, '¡Ya llegué, mi amor!']]) },
        { dur: 5, bg: 'default', sfx: 'scream', shake: 8,
          caption: 'Uno de los dos era un impostor. El otro, también, un poco.',
          draw: stand([[1, '#b9a7c9'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], [[1, '¡Él es el gemelo malvado!'], [1, '¡No, él!']]) },
        { dur: 5, bg: 'default', sfx: null, shake: 0,
          caption: 'Ella hizo la pregunta que solo su esposo sabría contestar.',
          draw: stand([[1, '#b9a7c9'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], [[0, '¿Cuál es mi color favorito?'], [1, 'El gris.']]) },
        { dur: 4.6, bg: 'default', sfx: 'crash', shake: 10,
          caption: 'Entonces la puerta se abrió por tercera vez.',
          draw: stand([[1, '#b9a7c9'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], [[1, '¡Ya llegué, mi amor!']]) },
        { dur: 5.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: ¿quién dejó prendida la fotocopiadora?',
          draw: stand([[1, '#b9a7c9'], [0, '#e8704a'], [0, '#e8704a'], [0, '#e8704a']], []) }
      ]
    },

    /* 58. EL DIFUNTO (7 panels | Día de los Muertos | sh10, boss) */
    {
      id: 'mac_58', title: 'El Difunto', style: 'native', music: 'mac_58', trigger: 'boss', novela: true,
      synopsis: 'The Dear Departed. Every November 2nd, Grandma Remedios sets out an altar for the late Don Turbo. Every November 2nd he comes back, to complain. This year there is one chair too many. In Spanish. Día de los Muertos.',
      panels: [
        { dur: 4.5, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Una vez al año vuelve… y siempre encuentra qué criticar ♪',
          draw: stand([[0, '#c93a48'], [0, '#dfe3ea'], [0, '#dfe3ea'], [1, '#b9a7c9'], [1, '#f0d48a']], []) },
        { dur: 5.9, bg: 'default', sfx: null, shake: 0,
          caption: 'Cada dos de noviembre, la abuela Remedios le ponía su altar al difunto Don Turbo.',
          draw: stand([[0, '#c93a48'], [0, '#dfe3ea'], [0, '#dfe3ea'], [1, '#b9a7c9'], [1, '#f0d48a']], []) },
        { dur: 4.8, bg: 'default', sfx: 'whistle', shake: 6,
          caption: 'Y cada dos de noviembre, el difunto regresaba. A quejarse.',
          draw: stand([[0, '#c93a48'], [0, '#dfe3ea'], [0, '#dfe3ea'], [1, '#b9a7c9'], [1, '#f0d48a']], [[0, '¿Otra vez el mismo pan?']]) },
        { dur: 5.4, bg: 'default', sfx: null, shake: 0,
          caption: 'Nada le parecía.',
          draw: stand([[0, '#c93a48'], [0, '#dfe3ea'], [0, '#dfe3ea'], [1, '#b9a7c9'], [1, '#f0d48a']], [[0, '¿Y mi tequila? Esto es agua de jamaica.'], [0, 'En mis tiempos, las aspiradoras teníamos bolsa.']]) },
        { dur: 5.4, bg: 'default', sfx: 'scream', shake: 8,
          caption: 'Pero este año había una silla de más.',
          draw: stand([[0, '#c93a48'], [0, '#dfe3ea'], [0, '#dfe3ea'], [1, '#b9a7c9'], [1, '#f0d48a']], [[0, '¿Y este quién es?'], [1, 'Es… el compadre. Me ayuda con las alfombras.']]) },
        { dur: 5.4, bg: 'default', sfx: 'crash', shake: 12, flash: '#ffb030',
          caption: 'El difunto no lo tomó bien.',
          draw: stand([[0, '#c93a48'], [0, '#dfe3ea'], [0, '#dfe3ea'], [1, '#b9a7c9'], [1, '#f0d48a']], [[0, '¡Ni un año me esperaste!'], [1, 'Tú llevabas descompuesto desde el ochenta y dos.']]) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… El año que viene, el difunto trae a su mamá.',
          draw: stand([[0, '#c93a48'], [0, '#dfe3ea'], [0, '#dfe3ea'], [1, '#b9a7c9'], [1, '#f0d48a']], []) }
      ]
    },

    /* 59. EL PELUQUÍN (7 panels | Hyper-realistic | sh28, launch) */
    {
      id: 'mac_59', title: 'El Peluquín', style: 'native', music: 'mac_59', trigger: 'launch', novela: true,
      synopsis: 'The Toupee. Don Humberto has the best head of hair in the neighborhood. Somebody opens a window. Then the toupee speaks: they have been together for twenty years. In Spanish. Hyper-realistic.',
      panels: [
        { dur: 4.4, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Lo nuestro es un secreto… pegado con cinta doble cara ♪',
          draw: stand([[0, '#7a4a2a'], [1, '#f0d48a'], [0, '#dfe3ea'], [1, '#b9a7c9']], []) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Don Humberto presumía la mejor cabellera de toda la colonia.',
          draw: stand([[0, '#7a4a2a'], [1, '#f0d48a'], [0, '#dfe3ea'], [1, '#b9a7c9']], [[2, 'Veinte años de casados y ni una cana.']]) },
        { dur: 4.4, bg: 'default', sfx: 'whistle', shake: 8,
          caption: 'Hasta que alguien abrió la ventana.',
          draw: stand([[0, '#7a4a2a'], [1, '#f0d48a'], [0, '#dfe3ea'], [1, '#b9a7c9']], [], '¡FFFUUUM!') },
        { dur: 4.8, bg: 'default', sfx: 'scream', shake: 10,
          caption: 'La verdad brilló. Literalmente.',
          draw: stand([[0, '#7a4a2a'], [1, '#f0d48a'], [0, '#dfe3ea'], [1, '#b9a7c9']], [[2, '¡Humberto! ¡Eres calvo!']]) },
        { dur: 5.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Y entonces, el peluquín habló.',
          draw: stand([[0, '#7a4a2a'], [1, '#f0d48a'], [0, '#dfe3ea'], [1, '#b9a7c9']], [[1, 'Ya no puedo callar. Humberto y yo llevamos veinte años juntos.']]) },
        { dur: 4.8, bg: 'default', sfx: 'crash', shake: 8,
          caption: 'Doña Bárbara ató cabos.',
          draw: stand([[0, '#7a4a2a'], [1, '#f0d48a'], [0, '#dfe3ea'], [1, '#b9a7c9']], [[2, '¿¡Dormías con ella puesta!? ¡En NUESTRA cama!']]) },
        { dur: 5, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: Humberto se prueba un sombrero.',
          draw: stand([[0, '#7a4a2a'], [1, '#f0d48a'], [0, '#dfe3ea'], [1, '#b9a7c9']], []) }
      ]
    },

    /* 60. ¡ACABO DE TRAPEAR! (7 panels | Otomí embroidery | sh66, load) */
    {
      id: 'mac_60', title: '¡Acabo de Trapear!', style: 'native', music: 'mac_60', trigger: 'load', novela: true,
      synopsis: 'I Just Mopped!. Doña Pura has mopped for three hours. Derrape comes home at six and rolls straight to the fridge. A judge has to divide the house. In Spanish. Otomí embroidery.',
      panels: [
        { dur: 4.4, bg: 'default', sfx: null, shake: 0,
          caption: '♪ Piso limpio, piso santo… no me lo pises, corazón ♪',
          draw: stand([[0, '#dfe3ea'], [0, '#e8862a'], [0, '#e8704a'], [1, '#b9a7c9']], []) },
        { dur: 5.7, bg: 'default', sfx: null, shake: 0,
          caption: 'Doña Pura trapeó tres horas. El piso brillaba como su matrimonio: por encimita.',
          draw: stand([[0, '#dfe3ea'], [0, '#e8862a'], [0, '#e8704a'], [1, '#b9a7c9']], []) },
        { dur: 4.6, bg: 'default', sfx: null, shake: 0,
          caption: 'A las seis en punto llegó Derrape.',
          draw: stand([[0, '#dfe3ea'], [0, '#e8862a'], [0, '#e8704a'], [1, '#b9a7c9']], [[0, '¡No pases! ¡Está mojado!']]) },
        { dur: 4.6, bg: 'default', sfx: 'scream', shake: 12,
          caption: 'Pasó. Derechito al refrigerador.',
          draw: stand([[0, '#dfe3ea'], [0, '#e8862a'], [0, '#e8704a'], [1, '#b9a7c9']], [], '¡NOOO!') },
        { dur: 5.2, bg: 'default', sfx: null, shake: 0,
          caption: 'Veinte años de matrimonio cabían en esa raya.',
          draw: stand([[0, '#dfe3ea'], [0, '#e8862a'], [0, '#e8704a'], [1, '#b9a7c9']], [[0, '¡Veinte años trapeando detrás de ti!'], [1, 'Es mi naturaleza, Pura. Soy… una llanta.']]) },
        { dur: 4.8, bg: 'default', sfx: 'gavel', shake: 8,
          caption: 'La jueza dividió la casa en dos. Con una raya.',
          draw: stand([[0, '#dfe3ea'], [0, '#e8862a'], [0, '#e8704a'], [1, '#b9a7c9']], []) },
        { dur: 4.8, bg: 'default', sfx: null, shake: 0,
          caption: 'Continuará… En el próximo capítulo: los niños heredan la llanta.',
          draw: stand([[0, '#dfe3ea'], [0, '#e8862a'], [0, '#e8704a'], [1, '#b9a7c9']], []) }
      ]
    }
  ];
  window.MacabreStories.push(...NOVELAS);
  window.MacabreNovelas = NOVELAS.map(s => s.id);
})();
