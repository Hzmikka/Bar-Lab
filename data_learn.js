/* BarLab · teoría por lección, temas generales, tareas (Lesson Drills) y banco de preguntas. Resumido del libro ABC en palabras propias. */
const THEORY = {
  '1': {
    sum: 'Martinis y Manhattans: cócteles de licor + vermouth que se piden casi siempre con marca. Herramienta: jigger.',
    pts: [
      ['Las 4 preguntas', '1) ¿Straight up o on the rocks? 2) ¿Gin o vodka? 3) ¿Qué marca? 4) ¿Olive o lemon twist?'],
      ['On the rocks', 'Rocks glass con hielo → vermouth → licor → garnish.'],
      ['Straight up', 'Cocktail glass enfriado → mixing glass con 1 scoop de hielo → vermouth y licor → STIR para enfriar → strain → garnish.'],
      ['Vermouth', 'Dry y sweet vermouth son vinos aperitivos: abren el apetito, por eso estos tragos se piden antes de comer.'],
      ['Regla Dry y Perfect', 'Dry = dry vermouth en lugar de sweet y lemon twist. Perfect = ¼ dry + ¼ sweet y lemon twist. Extra dry = solo un dash de vermouth. Dirty = + 1 tsp de olive juice.'],
      ['Garnish', 'Martini: olive o twist. Gibson: 3 cocktail onions. Manhattan/Rob Roy: cherry (versiones dry/perfect: twist). Gimlet: lime squeeze.']
    ]
  },
  '2': {
    sum: 'Bar mix drinks: TODOS se agitan (shake) o se licúan. Más los muddled specialties.',
    pts: [
      ['¿Qué es el bar mix?', 'Bar mix = sour mix = collins mix = margarita mix: jugo cítrico (limón o lima), azúcar y agua. Ya viene endulzado; se prepara un galón antes de cada turno.'],
      ['¿Por qué shake?', 'Para mezclar bien y crear una cabeza espumosa y un sabor parejo.'],
      ['Sours', 'Highball o cocktail glass. Garnish de todos los sours y collins: FLAG (naranja + cereza). Stone sour = cualquier sour + OJ.'],
      ['Margaritas', 'Borde de sal, tequila + licor de naranja (triple sec, Cointreau o Grand Marnier) + bar mix. El Sidecar es la "margarita" de brandy con borde de azúcar y twist.'],
      ['Collins', 'Collins glass con hielo: licor + bar mix, shake y TOP soda. Flag.'],
      ['Muddled', 'Old Fashioned: azúcar, bitters, splash de soda, naranja y cereza → muddle → hielo → whiskey. Mojito: azúcar + lima + menta → muddle → hielo → ron → top soda.']
    ]
  },
  '3': {
    sum: 'Highballs: licor + mixer, construido y servido en el mismo vaso con hielo. Herramienta: free pour.',
    pts: [
      ['Highball', 'La mayoría de los tragos que harás son highballs; el cliente suele decir lo que quiere (vodka & cranberry, rum & coke…).'],
      ['Double', 'Doble = 2 oz de licor (se refiere al licor, no al mixer).'],
      ['Splash', 'Splash ≈ ¼ oz de agua o mixer. Si piden un trago con splash, va en ROCKS glass (scotch con splash de soda).'],
      ['Términos', 'Side/Back: bebida sin alcohol aparte, sin costo. Chaser: bebida aparte para acompañar (mixer o cerveza). Neat: solo, sin hielo, a temperatura ambiente. Tall: vaso más grande, mismo licor, más hielo y mixer. On the rocks: con hielo.'],
      ['Marcas', 'Conoce las marcas: la mayoría pide por nombre (Absolut & Tonic, Bacardí & Coke, Dewar\'s & Soda…). Si no hay esa marca, debes avisar al cliente.'],
      ['Soda gun', 'Water, Lemon(-lime), Tonic, Soda, Orange, Cola, Diet, Ginger.']
    ]
  },
  '4': {
    sum: 'Creme drinks: llevan half & half; se agitan para crear cabeza espumosa y sabor parejo.',
    pts: [
      ['Regla', 'Los creme drinks SE AGITAN. La mayoría en highball con hielo; algunos se pueden pedir straight up (cocktail glass).'],
      ['Crema fresca', 'Revisa que el half & half esté fresco antes de preparar.'],
      ['Cacao blanco vs oscuro', 'Grasshopper, Pink Squirrel, Banshee, Golden Cadillac: cacao BLANCO. Brandy Alexander: cacao OSCURO + nutmeg.'],
      ['Apariencia', 'Higiene personal, disposición amable, alerta (manos fuera de los bolsillos, sin recostarse) y nunca beber, fumar, comer ni mascar chicle en servicio.']
    ]
  },
  '5': {
    sum: 'Misceláneos on the rocks (rocks glass con hielo) y clásicos straight up o on the rocks (stir & strain).',
    pts: [
      ['Rocks', 'Black Russian, Mudd Slide, Orgasm, Rusty Nail, Godfather, Godmother, Incredible Hulk, Thug Passion: rocks glass con hielo.'],
      ['Stir & strain', 'Kamikaze, Stinger, Negroni, Boulevardier: se remueven y cuelan; up o rocks.'],
      ['Sazerac', 'Cubre el vaso con absenta y bótala; en mixing glass con hielo: rye o bourbon, simple syrup y bitters; stir, strain y lemon twist.'],
      ['ID falsas', 'Laminado de mala calidad, letras inconsistentes, foto oscura/granulada o pegada, bordes cortados a tijera. Impostor: compara estatura, ojos, orejas, nariz, mentón.'],
      ['Leyes de Florida', 'Beber: 21. Servir/verter: 18. Recomendado pedir ID a quien parezca menor de 30. No puedes confiscar una ID falsa: rechaza la venta y llama a la policía.']
    ]
  },
  '5B': {
    sum: 'Martini madness: todos agitados (shaken) y servidos straight up en cocktail glass enfriado.',
    pts: [
      ['Familia', 'Cosmopolitan, Lemon Drop, Appletini, French Martini, Aviation y Last Word.'],
      ['Populares', 'Bee\'s Knees, Ward 8, Chocolatini, Espresso Martini, Razzatini, Blood & Sand.'],
      ['Truco', 'Aviation y Last Word comparten gin y maraschino: la azafata Violet (violette + lemon) se va y entra la verde Chartreuse (+ lime).']
    ]
  },
  '6': {
    sum: 'Tropicales y especiales: collins grandes o vasos especiales; algunos se licúan (frozen).',
    pts: [
      ['Iced teas', 'Las 5 básicas: vodka, gin, rum, tequila y triple sec (¼ de cada una), bar mix, shake y el top define el nombre.'],
      ['Tops', 'Long Island: coca. Electric Lemonade: Sprite. Blue: curaçao + 7UP. Long Beach: cranberry. Florida: OJ. California: grapefruit. Hawaii: piña. Crackhead: Red Bull.'],
      ['Frozen', 'Piña colada, strawberry daiquiri, rum runner: blend (o shake si es en collins con hielo).']
    ]
  },
  '7': {
    sum: 'Shooters: tragos fríos (chilled) o en capas (layered). La receta varía por región: si dudas, pregunta.',
    pts: [
      ['Regla', 'Si lleva jugo → se agita con hielo y se cuela (chill). Si solo lleva licores → casi siempre en capas.'],
      ['Capas', 'Se vierte despacio sobre el dorso del bar spoon; el más denso abajo.'],
      ['Shooters clave', 'B-52, Blow Job, chilled Patrón/Cuervo, Kamikaze, Sex on the Beach, Surfer on Acid, Washington Apple.']
    ]
  },
  '8': {
    sum: 'After dinner, cócteles de vino y champagne, y café.',
    pts: [
      ['Cognac', 'Brandy snifter, generalmente neat. Clases: VS, VSOP, XO y especiales (Hennessy Paradis, Louis XIII…).'],
      ['Licores', 'Se sirven en snifter, cordial glass o on the rocks: amaretto, Baileys, B&B, Bénédictine, Cointreau, Drambuie, Frangelico, Grand Marnier, Kahlúa, Sambuca.'],
      ['Champagne', 'Solo de la región de Champagne (Francia). Uvas: Chardonnay, Pinot Noir, Pinot Meunier. De más seco a más dulce: Extra Brut, Extra Dry, Brut, Sec, Demi-Sec, Doux. Se sirve frío en flute.'],
      ['Abrir champagne', 'Quita el bozal y la cápsula, pulgar sobre el corcho, botella a 45°, gira la BOTELLA (no el corcho), sirve en dos tiempos y llena ⅔.'],
      ['Abrir vino', 'Corta la cápsula ¼" bajo el borde, limpia la boca, saca el corcho, limpia otra vez. Sirve primero un poco al anfitrión, luego a la derecha, y al anfitrión al final.']
    ]
  },
  'X': { sum: 'Recetas extra del libro (prohibición y suplementarios). Buenas para el examen de cultura general.', pts: [['Prohibición', 'Gin Rickey, Old Fashioned, Sidecar, French 75, Mary Pickford, Bee\'s Knees, Highball, Ward Eight, Southside y Corpse Reviver.']] }
};

/* Temas generales del libro */
const TOPICS = [
  { t: 'Speed rack (memorízalo)', b: [['Rack A', '1 Vodka · 2 Gin · 3 Rum · 4 American whiskey · 5 Bourbon · 6 Scotch'], ['Rack B', '1 Dry vermouth · 2 Sweet vermouth · 3 Grenadine · 4 Rose\'s lime · 5 Triple sec · 6 Tequila'], ['Truco A', '"Vi Ganar al Ron" (V-G-R) y luego los tres whiskies de más claro a más ahumado: americano, bourbon, scotch.'], ['Truco B', '"Dos Señoritas Gritan: ¡Lima, Triple Tequila!" (D-S-G-L-T-T).'], ['Regla', 'Devuelve cada botella a su lugar, etiqueta al frente y pourers en la misma dirección.']] },
  { t: 'Medidas', b: [['Dash', '4 a 6 gotas'], ['Teaspoon', '⅛ oz · 3 tsp = 1 tbsp = ½ oz'], ['Pony', '1 oz'], ['Jigger', '1½ oz'], ['Cup', '8 oz'], ['½ lima fresca', '½ oz · ½ limón: ½ a ¾ oz'], ['Botellas', '500 ml (pint) = 10 jiggers · 750 ml (fifth) = 17 · 1 L (quart) = 22'], ['Vino', 'Copa = 4 oz · 375 ml = 3 copas · 750 ml = 6 · 1.5 L (magnum) = 12'], ['Free pour', '4 counts = 1 oz · 6 counts = 1½ oz']] },
  { t: 'Front bar', b: [['1 Counter · 2 Station rail', 'Prepara el trago donde el cliente lo vea.'], ['3 Speed rack', 'Licores de la casa (well).'], ['4–8 Fregaderos', 'Drain board, wash sink (jabón sin espuma; cambia el agua cada 2 h), #1 rinse (agua corriente), #2 rinse (sanitizante), drain board.'], ['9 Ice bin', 'Cocktail unit. Siempre con ice scoop: nunca con la mano ni con el vaso.'], ['10 Tap system', 'Barriles de cerveza (cuartos o mitades).']] },
  { t: 'Herramientas y mixing kit', b: [['Bar tools', 'Shot glass, jigger, cucharas medidoras, measuring cup, muddler, tin grande y chico, mixing glass, strainer, citrus reamer, pitcher, ice bucket, blender, corkscrew, paring knife, bottle opener, bar spoon.'], ['Mixing kit', '1 tin grande, 1 mixing glass, 1 tin chico, bar spoon, strainer, ice scoop y 12 pourers + waiter\'s corkscrew y encendedor.']] },
  { t: 'Garnish y fruta', b: [['Estándar', 'Olives, cherries, lemon twists, limes, oranges, pineapple.'], ['Flag', 'Naranja + cereza en un palillo ("garbage" o "flag it").'], ['Lima', '~16 wedges por lima; cubre con la mano al exprimir.'], ['Naranja', 'Rodajas de ¼" (ni muy finas ni muy gruesas).'], ['Twist', 'Retuerce sobre el vaso para soltar los aceites; pásalo por el borde.'], ['Maraschino', 'Roja = sabor almendra; verde = menta.'], ['Funcionales', 'Twist: Sidecar, Martini. Lime squeeze: Mojito, Margarita, Moscow Mule. Pearl onion: Gibson.']] },
  { t: 'Niveles de precio', b: [['Orden', 'Well < Call < Premium < Top shelf < Super premium.'], ['Well', 'Licor de la casa, cuando el cliente no pide marca.'], ['Call', 'Marca pedida por nombre (Beefeater Martini, VO Manhattan, Chivas & water).'], ['Proof', '1 grado proof = ½ % de alcohol: 80 proof = 40 %.'], ['Neutral spirits', 'Alcohol de grano sin sabor ni color; base de casi todos los licores.']] },
  { t: 'Whiskey', b: [['Bourbon', '≥ 51 % maíz (EE.UU.).'], ['Corn', '≥ 80 % maíz.'], ['Rye', '≥ 51 % centeno.'], ['Bonded', 'Straight, ≥ 4 años, ≥ 100 proof.'], ['Canadian', 'Granos mezclados, 3–5 años en Canadá.'], ['Irish', 'Cebada, Irlanda.'], ['Scotch', 'Cebada, ahumado, Escocia. Single malts: Highland/Speyside (con cuerpo, algo ahumado), Lowland (suave), Islay/Campbeltown (intenso, a mar).'], ['Blended', 'Straight whiskey + neutral spirits: ligero.']] },
  { t: 'Servicio al cliente', b: [['45 segundos', 'Reconoce a todo cliente en menos de 45 s.'], ['Filosofía', 'La gente sale a socializar y entretenerse: "Let me make you special".'], ['Reglas', 'Saluda, sé cortés, aprende nombres, mantén la barra limpia, sirve primero a las damas, no regales tragos, no bebas en el trabajo, no discutas, y no sirvas a nadie intoxicado.']] },
  { t: 'Leyes y alcohol', b: [['Edad', 'FL: 21 para beber; 18 para servir.'], ['ID válida', 'Licencia de cualquier estado, pasaporte, ID estatal o militar.'], ['ID falsa', 'Solo la policía puede quedarse con ella.'], ['Menores', 'Vender a menores: multa, suspensión o revocación. 1.ª vez: $1,000 + 7 días; 2.ª en 3 años: $3,000 + 30 días; 3.ª: revocación.'], ['Botellas vacías', 'Se pueden guardar para inventario, pero rotas o sin etiqueta.'], ['Marrying', 'Rellenar una botella con otra NO es legal.'], ['Marca', 'Si sirves otra marca distinta a la pedida, debes avisar.'], ['Open container', 'No puedes dejar salir a un cliente con un trago abierto.']] },
  { t: 'Vino y champagne', b: [['Varietales', 'Se llaman como la uva. Blancos: Chardonnay, Pinot Grigio, Sauvignon Blanc, Riesling… Tintos: Cabernet, Merlot, Pinot Noir, Malbec, Zinfandel, Syrah/Shiraz.'], ['Ley', 'Debe ser ≥ 75 % del varietal y venir de la región indicada.'], ['Servicio', 'Blancos y rosados fríos; tintos a temperatura ambiente.'], ['Sherry y Port', 'Después de cenar, copa de sherry (~2 oz). Sherries: Harvey\'s Bristol Cream, Dry Sack. Ports: Graham\'s, Fonseca.'], ['Dubonnet', 'Vino aperitivo (rojo o blanco), antes de comer.'], ['Cerveza', '2 tipos: lager y ale. Head = ~20 % de espuma.']] },
  { t: 'Glosario rápido', b: [['86', 'Cliente al que se le corta el servicio, o producto agotado.'], ['Back/Side', 'Bebida sin alcohol aparte, sin costo.'], ['Build', 'Verter todo directo en el vaso con hielo, en orden, sin mezclador.'], ['Float', 'Capa encima sin mezclar.'], ['Frappé', 'Sobre hielo picado fino.'], ['Mist', 'Licor sobre hielo picado en rocks glass, con twist.'], ['Topless', 'Margarita sin sal.'], ['Up', 'Sin hielo, o enfriado con hielo y colado.'], ['Wet', 'Más mixer y menos licor (wet martini = más vermouth).'], ['Virgin', 'Sin licor.'], ['Par', 'Inventario fijo de cada licor en la barra.'], ['Proprietary vs generic', 'Propietario: de una sola marca (Baileys, Kahlúa, Drambuie). Genérico: un tipo que hacen varias (crème de cacao, crème de menthe).']] },
  { t: 'Entrevista', b: [['¿Por qué contratarte?', 'Curso de 40 h; más de 100 cócteles; 1½–2 tragos por minuto; 500–1,000 tragos en la práctica (≈3–6 meses de experiencia); servicio al cliente y alcohol awareness.'], ['Consejos', 'Ve en horas tranquilas, preséntate con apretón firme, viste según el lugar, no hables mal de trabajos anteriores, escucha, y haz seguimiento en persona.']] }
];

/* Tareas del libro (Lesson Drills) — respuesta modelo */
const DRILLS = {
  '1': [['¿Qué lleva un Martini?', '¼ oz dry vermouth + 1½ oz gin o vodka'], ['¿Con qué se decoran los Martinis?', 'Olive o lemon twist'], ['¿Qué lleva un Gibson?', '¼ oz dry vermouth, 1½ oz gin o vodka, 3 cocktail onions'], ['¿Qué lleva un Manhattan?', '¼ oz sweet vermouth (dash de bitters opcional) + 1½ oz whiskey'], ['¿Con qué se decoran los Manhattans?', 'Cherry'], ['¿En qué vaso se sirve un Manhattan o Martini?', 'Cocktail glass (straight up) o rocks glass (on the rocks)'], ['¿Qué significa "dirty"?', 'Agregar olive juice (jugo de aceituna)']],
  '2': [['¿De qué está hecho el bar mix?', 'Jugo de limón o lima, azúcar y agua'], ['¿Por qué se agitan los bar mix drinks?', 'Para mezclar bien y crear espuma y un sabor parejo'], ['¿En qué vaso va un Whiskey Sour?', 'Highball o cocktail'], ['¿Qué lleva un Side Car?', '1 oz brandy, ½ oz triple sec, bar mix; borde de azúcar y lemon twist'], ['¿Qué lleva un Tom Collins?', '1 oz gin, bar mix, shake, top soda; flag'], ['¿Qué es un flag?', 'Una rodaja de naranja y una cereza juntas'], ['¿Qué garnish llevan sours y collins?', 'Flag (orange & cherry)'], ['¿Para qué sirven los bitters?', 'Para realzar el sabor de los cócteles']],
  '3': [['¿Qué significa neat?', 'Licor solo a temperatura ambiente, sin hielo ni mixer'], ['Sex on the Beach', '½ vodka, ½ peach schnapps, cranberry y OJ'], ['Bay Breeze', 'Vodka, ½ cranberry, ½ pineapple'], ['Screwdriver', 'Vodka y OJ'], ['Tequila Sunrise', 'Tequila, OJ, ¼ grenadine'], ['Gin Rickey', 'Gin, ¼ fresh lime juice, top club soda, lime wedge'], ['Seven & Seven', 'Seagram\'s 7 y 7UP'], ['Madras', 'Vodka, ½ cranberry, ½ OJ'], ['Seabreeze', 'Vodka, ½ cranberry, ½ grapefruit'], ['Cape Cod', 'Vodka, cranberry, lime'], ['Paloma', 'Tequila, grapefruit y club soda (o grapefruit soda), lime'], ['Tanqueray & Tonic', 'Tanqueray, tonic, lime'], ['Energy Drink', 'Vodka y Red Bull']],
  '4': [['¿Qué lleva un Sombrero?', 'Kahlúa y half & half'], ['Ingredientes del White Russian', '½ vodka, ½ Kahlúa, half & half; shake'], ['¿Qué vaso para el Brandy Alexander?', 'Cocktail o highball'], ['Garnish del Brandy Alexander', 'Nuez moscada (nutmeg) espolvoreada'], ['¿A qué sabe la crème de cacao?', 'Chocolate'], ['¿Qué herramientas deberías tener?', 'Jigger, shaker, strainer, bar spoon, bottle opener, corkscrew y muddler']],
  '5': [['Black Russian', '1 vodka + ½ Kahlúa (rocks)'], ['Orgasm', '½ Kahlúa, ½ amaretto, ½ Baileys'], ['Negroni', '½ gin, ½ Campari, ½ sweet vermouth; orange slice'], ['Cosmopolitan', '1½ citron vodka, ½ Cointreau, ¼ cranberry, ¼ lime'], ['Rusty Nail', '1 scotch + ½ Drambuie'], ['Godfather', '1 scotch + ½ amaretto'], ['¿Qué es el Drambuie?', 'Licor de miel, scotch y hierbas']],
  '5B': [['¿Qué lleva un Cosmo?', 'Citron vodka, Cointreau, cranberry y lime'], ['¿Qué lleva un Appletini?', 'Vodka, sour apple schnapps, splash de bar mix'], ['¿Qué lleva un Lemon Drop?', 'Citron vodka, triple sec, splash bar mix, borde de azúcar'], ['¿Qué lleva un French Martini?', 'Vodka, Chambord, splash de piña, twist']],
  '6': [['Las 5 bases de los iced teas', 'Vodka, gin, rum, tequila y triple sec'], ['¿Qué hace azul al Blue Iced Tea?', 'Blue curaçao'], ['Ingredientes y garnish del Rum Runner', 'Light rum, blackberry brandy, banana liqueur, dash grenadine, OJ y bar mix; flag']],
  '7': [['Surfer on Acid', 'Malibu, Jägermeister, pineapple'], ['Sex on the Beach (shot)', 'Vodka, peach schnapps, OJ y cranberry'], ['Kamikaze', 'Vodka, triple sec, Rose\'s lime'], ['Washington Apple', 'Crown Royal, sour apple, cranberry']],
  '8': [['¿En qué vaso va el cognac?', 'Brandy snifter'], ['Tres clasificaciones de cognac', 'VS, VSOP, XO'], ['¿Qué lleva una Mimosa?', 'OJ y ¾ champagne'], ['¿En qué vaso va un Kir Royal?', 'Champagne flute'], ['Grand Marnier straight up: ¿qué vaso?', 'Snifter (o cordial)'], ['¿Qué lleva un French 75?', '1 gin, ¼ lemon, ¼ simple, top champagne, twist']]
};

/* Banco de preguntas de teoría: [lección, pregunta, correcta, [incorrectas]] */
const QB = [
  ['1', '¿Qué vermouth lleva el Martini clásico?', 'Dry vermouth', ['Sweet vermouth', 'Lillet', 'Ninguno']],
  ['1', '"Perfect" en un Manhattan significa…', '¼ dry + ¼ sweet vermouth', ['Doble whiskey', 'Sin vermouth', 'Con bitters']],
  ['1', 'Un Rob Roy se hace con…', 'Scotch', ['Bourbon', 'Gin', 'Rye']],
  ['1', '¿Qué garnish lleva un Dry Manhattan?', 'Lemon twist', ['Cherry', 'Olive', 'Onions']],
  ['1', 'Al hacer un Martini, ¿qué va primero?', 'El vermouth', ['El gin', 'El hielo al final', 'La olive']],
  ['1', 'Los vermouths son…', 'Vinos aperitivos que abren el apetito', ['Licores de café', 'Destilados de agave', 'Bitters']],
  ['1', '¿Qué es un In & Out Martini?', 'Vermouth que se bota antes de echar el licor', ['Martini sin hielo', 'Martini con onion', 'Martini con doble vermouth']],
  ['1', 'El Vesper se hizo famoso por…', 'James Bond (Casino Royale)', ['Sex and the City', 'Al Capone', 'Hemingway']],
  ['2', '¿Qué es el bar mix?', 'Cítrico (limón/lima) + azúcar + agua', ['Jugo de naranja', 'Crema', 'Sirope de granada']],
  ['2', 'Los bar mix drinks siempre se…', 'Agitan (shake) o licúan', ['Remueven', 'Construyen sin mezclar', 'Flamean']],
  ['2', 'Garnish de sours y collins', 'Flag (naranja + cereza)', ['Olive', 'Lemon twist', 'Mint']],
  ['2', 'Stone sour =', 'Cualquier sour + OJ', ['Sour sin hielo', 'Sour con soda', 'Sour con grenadine']],
  ['2', 'El Side Car lleva el borde con…', 'Azúcar', ['Sal', 'Chili', 'Nada']],
  ['2', 'En un Old Fashioned, el whiskey va…', 'Al final, después de machacar y poner hielo', ['Primero', 'Antes del azúcar', 'No lleva whiskey']],
  ['2', '¿Qué lleva el Golden Margarita?', '1800 Reposado + Cointreau', ['Tequila + Grand Marnier', 'Tequila + triple sec', 'Mezcal + Cointreau']],
  ['3', 'Una orden "double" se refiere a…', '2 oz de licor', ['Doble mixer', 'Dos vasos', 'Doble hielo']],
  ['3', 'Un trago con "splash" se sirve en…', 'Rocks glass', ['Collins', 'Flute', 'Snifter']],
  ['3', '"Neat" significa…', 'Solo, sin hielo, a temperatura ambiente', ['Con hielo', 'Agitado y colado', 'Con agua']],
  ['3', '"Back" o "side" es…', 'Bebida sin alcohol aparte, sin costo', ['Doble shot', 'Un chaser de cerveza pagado', 'Licor flotando']],
  ['3', 'Bay Breeze lleva…', 'Vodka, cranberry y piña', ['Vodka, cranberry y grapefruit', 'Vodka y OJ', 'Rum y piña']],
  ['3', 'Harvey Wallbanger es un Screwdriver con…', 'Float de Galliano', ['Grenadine', 'Peach schnapps', 'Soda']],
  ['3', 'El Moscow Mule lleva…', 'Ginger beer', ['Ginger ale', 'Tonic', 'Cola']],
  ['3', 'Cuba Libre vs Rum & Coke:', 'El Cuba Libre lleva lime', ['El Cuba Libre lleva dark rum', 'Son idénticos', 'El Cuba Libre no lleva hielo']],
  ['3', 'Botones del soda gun', 'Water, lemon-lime, tonic, soda, orange, cola, diet, ginger', ['Solo cola y soda', 'Jugos y crema', 'Vermouths']],
  ['4', 'Los creme drinks se…', 'Agitan para crear espuma', ['Remueven', 'Construyen', 'Flamean']],
  ['4', '¿Cuál usa crème de cacao OSCURO?', 'Brandy Alexander', ['Grasshopper', 'Banshee', 'Pink Squirrel']],
  ['4', 'Grasshopper lleva…', 'Green crème de menthe + white cacao + half & half', ['Midori + crema', 'Kahlúa + crema', 'Galliano + crema']],
  ['5', 'Edad para beber en Florida', '21', ['18', '19', '20']],
  ['5', 'Edad recomendada para pedir ID', 'Menores de 30', ['Menores de 21', 'Menores de 25', 'Todos los mayores de 40']],
  ['5', 'Si te muestran una ID falsa…', 'No la confiscas: rechazas la venta y llamas a la policía', ['Te la quedas', 'La rompes', 'Sirves la mitad']],
  ['5', 'Rusty Nail lleva…', 'Scotch + Drambuie', ['Bourbon + amaretto', 'Vodka + Kahlúa', 'Brandy + menthe']],
  ['5', 'Negroni:', '½ gin, ½ Campari, ½ sweet vermouth', ['1 gin, ½ dry vermouth', 'Gin y tonic', 'Campari y soda']],
  ['5', 'Primera multa por vender a un menor (FL)', '$1,000 y 7 días de suspensión', ['$100', 'Revocación inmediata', '$5,000']],
  ['5B', 'Aviation lleva…', 'Gin, maraschino, crème de violette y lemon', ['Gin, Chartreuse y lime', 'Vodka, Chambord y piña', 'Rum y miel']],
  ['5B', 'Last Word lleva…', 'Gin, maraschino, green Chartreuse y lime', ['Gin, violette y lemon', 'Rye y lemon', 'Vodka y cranberry']],
  ['5B', 'Los martinis de Martini madness se…', 'Agitan y sirven straight up', ['Construyen en rocks', 'Licúan', 'Sirven en collins']],
  ['5B', "Bee's Knees endulza con…", 'Miel', ['Grenadine', 'Simple syrup', 'Bar mix']],
  ['6', 'Las 5 bases del Long Island', 'Vodka, gin, rum, tequila, triple sec', ['Vodka, gin, rum, whiskey, brandy', 'Gin, rum, Kahlúa, triple, tequila', 'Solo vodka y gin']],
  ['6', 'El Long Beach Iced Tea termina con…', 'Cranberry', ['Coca', 'Sprite', 'OJ']],
  ['6', 'El Tokyo Iced Tea lleva float de…', 'Midori', ['Chambord', 'Blue curaçao', 'Galliano']],
  ['7', 'Si un shooter lleva jugo, normalmente…', 'Se agita y se enfría', ['Va en capas', 'Se flamea', 'Se sirve neat']],
  ['7', 'Orden de capas del B-52 (abajo→arriba)', 'Kahlúa, Baileys, Grand Marnier', ['Baileys, Kahlúa, Grand Marnier', 'Grand Marnier, Baileys, Kahlúa', 'Kahlúa, Grand Marnier, Baileys']],
  ['8', 'Clases de cognac', 'VS, VSOP, XO', ['Blanco, reposado, añejo', 'Brut, sec, doux', 'Call, premium, top shelf']],
  ['8', 'El champagne más seco es…', 'Extra Brut', ['Doux', 'Demi-Sec', 'Sec']],
  ['8', 'Uvas del champagne', 'Chardonnay, Pinot Noir, Pinot Meunier', ['Merlot, Cabernet, Syrah', 'Riesling, Albariño', 'Malbec y Gamay']],
  ['8', 'Al abrir champagne giras…', 'La botella, no el corcho', ['El corcho', 'Nada, lo jalas', 'El bozal']],
  ['8', 'Un Kir Royal se sirve en…', 'Champagne flute', ['Wine glass', 'Snifter', 'Rocks']],
  ['G', 'Orden del speed rack A', 'Vodka, gin, rum, American whiskey, bourbon, scotch', ['Gin, vodka, rum, scotch, bourbon, whiskey', 'Vodka, rum, gin, tequila, bourbon, scotch', 'Rum, vodka, gin, whiskey, scotch, bourbon']],
  ['G', 'Orden del speed rack B', 'Dry, sweet, grenadine, Rose\'s lime, triple sec, tequila', ['Sweet, dry, triple, grenadine, lime, tequila', 'Tequila, triple, lime, grenadine, sweet, dry', 'Dry, grenadine, sweet, triple, lime, tequila']],
  ['G', '1 jigger =', '1½ oz', ['1 oz', '2 oz', '¾ oz']],
  ['G', '1 pony =', '1 oz', ['½ oz', '1½ oz', '2 oz']],
  ['G', '1 dash =', '4 a 6 gotas', ['¼ oz', '1 tsp', '1 tbsp']],
  ['G', 'Free pour: 4 counts =', '1 oz', ['½ oz', '1½ oz', '2 oz']],
  ['G', 'Una botella de 750 ml rinde…', '17 jiggers', ['10 jiggers', '22 jiggers', '25 jiggers']],
  ['G', '80 proof =', '40 % de alcohol', ['80 %', '20 %', '50 %']],
  ['G', 'Bourbon: mínimo de maíz', '51 %', ['80 %', '100 %', '40 %']],
  ['G', 'Gin se redestila con…', 'Bayas de enebro (juniper)', ['Agave', 'Caña de azúcar', 'Papa']],
  ['G', 'Tequila se hace solo de…', 'Agave azul', ['Maguey de cualquier tipo', 'Caña', 'Maíz']],
  ['G', 'El licor más antiguo según el libro', 'Brandy', ['Vodka', 'Gin', 'Rum']],
  ['G', 'Segundo fregadero de enjuague (#2 rinse) contiene…', 'Sanitizante', ['Jabón', 'Agua caliente sola', 'Hielo']],
  ['G', 'Para sacar hielo usas…', 'Ice scoop', ['El vaso', 'La mano', 'El jigger']],
  ['G', 'Tiempo máximo para reconocer a un cliente', '45 segundos', ['2 minutos', '10 segundos', '5 minutos']],
  ['G', 'Maraschino cherry roja tiene sabor a…', 'Almendra', ['Menta', 'Cereza ácida', 'Vainilla']],
  ['G', '"86" significa…', 'Cortar el servicio a alguien o producto agotado', ['Trago doble', 'Propina', 'Cerrar la barra']],
  ['G', '"Topless" margarita =', 'Sin sal', ['Sin hielo', 'Sin tequila', 'Con doble triple sec']],
  ['G', 'Orden de precios', 'Well < Call < Premium < Top shelf < Super premium', ['Call < Well < Premium', 'Premium < Call < Well', 'Top shelf < Premium < Call']],
  ['G', 'Southern Comfort sabe a…', 'Durazno, miel y bourbon', ['Café', 'Menta', 'Coco']],
  ['G', 'Frangelico sabe a…', 'Avellana', ['Almendra', 'Café', 'Naranja']],
  ['G', 'Chambord sabe a…', 'Frambuesa negra', ['Mora', 'Cereza', 'Uva']],
  ['G', 'Drambuie sabe a…', 'Miel, scotch y hierbas', ['Anís', 'Café', 'Coco']],
  ['G', 'Galliano sabe a…', 'Regaliz y vainilla', ['Melón', 'Naranja', 'Chocolate']]
];
