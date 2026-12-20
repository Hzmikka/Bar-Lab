/* BarLab · recetas por lección (libro ABC) + mnemotecnias.
   Pasos: "," = en orden · "+" = mismo paso, cualquier orden · "|" = alternativas · id:cantidad · g:garnish
   two:true = se puede pedir Straight Up o On the Rocks. */
const LESSONS = [
  { id: '1', n: 'Lección 1', t: 'Martinis & Manhattans', tool: 'Jigger' },
  { id: '2', n: 'Lección 2', t: 'Bar mix & muddled', tool: 'Jigger' },
  { id: '3', n: 'Lección 3', t: 'Highballs', tool: 'Free pour' },
  { id: '4', n: 'Lección 4', t: 'Creme drinks', tool: 'Jigger' },
  { id: '5', n: 'Lección 5', t: 'Misceláneos', tool: 'Jigger' },
  { id: '5B', n: 'Lección 5B', t: 'Martini madness', tool: 'Jigger' },
  { id: '6', n: 'Lección 6', t: 'Tropical & iced teas', tool: 'Free pour' },
  { id: '7', n: 'Lección 7', t: 'Shooters', tool: 'Free pour' },
  { id: '8', n: 'Lección 8', t: 'After dinner, vino & café', tool: 'N/A' },
  { id: 'X', n: 'Extra', t: 'Prohibición y populares', tool: '—' }
];
const REC = [];
function r(l, fam, name, glass, steps, mn, o) { REC.push(Object.assign({ l, fam, name, glass, steps, mn: mn || '' }, o || {})); }

/* ───────── LECCIÓN 1 · Martinis & Manhattans (stir & strain o build on the rocks) ───────── */
const UP = 'chill,mg,ice,';
r('1', 'Martinis', 'Martini', 'cocktail', UP + 'dry:¼,gin|vodka:1½,stir,strain,g:olive|twist',
  'La dama primero: el vermouth (¼) entra ANTES que el destilado (1½). "Un cuarto y uno y medio" = 1¾ en total. Las 4 preguntas: ¿up o rocks? ¿gin o vodka? ¿marca? ¿olive o twist?', { two: true });
r('1', 'Martinis', 'Extra Dry Martini', 'cocktail', UP + 'dry:dash,gin|vodka:1½,stir,strain,g:olive|twist',
  'Extra Dry = extra poquito vermouth: solo un DASH (4–6 gotas). Más seco = menos vermouth.', { two: true });
r('1', 'Martinis', 'Dirty Martini', 'cocktail', UP + 'dry:¼,olivej:1tsp,gin|vodka:1½,stir,strain,g:olive',
  'Dirty = se "ensucia" con jugo de aceituna (1 cucharadita). Si es sucio de aceituna, se decora con aceituna: nunca twist.', { two: true });
r('1', 'Martinis', 'In & Out Martini', 'cocktail', UP + 'dry:¼,dump,gin|vodka:1½,stir,strain,g:olive|twist',
  'IN & OUT: el vermouth entra (in) a perfumar el hielo y sale (out): THROW OUT antes de echar el gin o vodka.');
r('1', 'Martinis', 'Gibson', 'cocktail', UP + 'dry:¼,gin|vodka:1½,stir,strain,g:onions',
  '"GibsON-ION": la cebolla (onion) está escondida en el nombre. Igual que el Martini pero con 3 cocktail onions.', { two: true });
r('1', 'Manhattans', 'Manhattan', 'cocktail', UP + 'sweet:¼,whiskey:1½,stir,strain,g:cherry',
  'Manhattan de noche = luces ROJAS: sweet vermouth rojo + cherry roja. Whiskey americano. (Dash de bitters opcional.)', { two: true });
r('1', 'Manhattans', 'Bourbon Manhattan', 'cocktail', UP + 'sweet:¼,bourbon:1½,stir,strain,g:cherry',
  'B de Bourbon: el mismo Manhattan rojo, solo cambia el whiskey por bourbon.', { two: true });
r('1', 'Manhattans', 'Rob Roy', 'cocktail', UP + 'sweet:¼,scotch:1½,stir,strain,g:cherry',
  'Rob Roy era un héroe ESCOCÉS → scotch. Sigue siendo rojo: sweet vermouth + cherry (dash de orange bitters opcional).', { two: true });
r('1', 'Manhattans', 'Dry Manhattan', 'cocktail', UP + 'dry:¼,whiskey:1½,stir,strain,g:twist',
  'Regla DRY: cambia el sweet por DRY y la cherry por LEMON TWIST. Seco = limón.', { two: true });
r('1', 'Manhattans', 'Dry Bourbon Manhattan', 'cocktail', UP + 'dry:¼,bourbon:1½,stir,strain,g:twist', 'Bourbon + regla DRY: dry vermouth y lemon twist.', { two: true });
r('1', 'Manhattans', 'Dry Rob Roy', 'cocktail', UP + 'dry:¼,scotch:1½,stir,strain,g:twist', 'Escocés seco: scotch + dry vermouth + lemon twist.', { two: true });
r('1', 'Manhattans', 'Perfect Manhattan', 'cocktail', UP + 'dry:¼+sweet:¼,whiskey:1½,stir,strain,g:twist',
  'PERFECT = perfecto equilibrio: mitad y mitad (¼ dry + ¼ sweet) y lemon twist.', { two: true });
r('1', 'Manhattans', 'Perfect Bourbon Manhattan', 'cocktail', UP + 'dry:¼+sweet:¼,bourbon:1½,stir,strain,g:twist', 'Perfect = ¼ + ¼, con bourbon y twist.', { two: true });
r('1', 'Manhattans', 'Perfect Rob Roy', 'cocktail', UP + 'dry:¼+sweet:¼,scotch:1½,stir,strain,g:twist', 'Perfect = ¼ + ¼, con scotch y twist.', { two: true });
r('1', 'Martinis', 'Vesper', 'cocktail', UP + 'lillet:¼,gin:1½,vodka:½,stir|shake,strain,g:twist',
  'James Bond (Casino Royale) pide L-G-V: Lillet ¼ ("Licencia"), Gin 1½, Vodka ½. Stir o shake, siempre lemon twist.');
r('1', 'Martinis', 'Gimlet', 'rocks|cocktail', 'ice,roses:¼,gin|vodka:1½,g:squeeze',
  'GIMLET suena a "GIN-LIME": ¼ de Rose\'s lime juice + 1½ gin o vodka, y lime squeeze. Rocks o cocktail.');

/* ───────── LECCIÓN 2 · Bar mix (shaken) ───────── */
const SH = 'ice,tin,';
r('2', 'Sours', 'Daiquiri', 'highball|cocktail', SH + 'rum:1,bar:fill,shake,strain,g:lime',
  'Daiquirí es una playa cubana: RON + bar mix, shake, y la playa es verde → lime.');
r('2', 'Sours', 'Bacardi Cocktail', 'highball|cocktail', SH + 'bacardi:1,gren:dash,bar:fill,shake,strain,g:cherry',
  'Bacardí Cocktail se sonroja: un dash de grenadine (rojo) y cherry roja.');
r('2', 'Sours', 'Whiskey Sour', 'highball|cocktail', SH + 'whiskey:1,bar:fill,shake,strain,g:flag',
  'Todos los SOURS se ponen la BANDERA: flag = naranja + cereza.');
r('2', 'Sours', 'Amaretto Sour', 'highball|cocktail', SH + 'amaretto:1,bar:fill,shake,strain,g:flag', 'Sour de almendra: amaretto + bar mix + flag.');
r('2', 'Sours', 'Stone Sour', 'highball|cocktail', SH + 'whiskey:1,bar:fill+oj:splash,shake,strain,g:flag',
  'STONE = una piedra NARANJA: cualquier sour + OJ.');
r('2', 'Margaritas', 'Margarita', 'highball|cocktail', 'rim:salt,' + SH + 'tequila:1,triple:½,bar:fill,shake,strain,g:lime',
  'Mar-GARITA tiene sal de mar en el borde. T + T: Tequila 1, Triple sec ½. Lime.');
r('2', 'Margaritas', 'Golden Margarita', 'highball|cocktail', 'rim:salt,' + SH + 'reposado:1,cointreau:½,bar:fill,shake,strain,g:lime',
  'GOLDEN = oro: 1800 Reposado (dorado) + Cointreau.');
r('2', 'Margaritas', 'Cadillac Margarita', 'highball|cocktail', 'rim:salt,' + SH + 'reposado:1,grandm:½,bar:fill,shake,strain,g:lime',
  'Cadillac = auto de lujo: 1800 Reposado + GRAND Marnier (el gran señor).');
r('2', 'Margaritas', 'Side Car', 'highball|cocktail', 'rim:sugar,' + SH + 'brandy:1,triple:½,bar:fill,shake,strain,g:twist',
  'Moto con sidecar: Brrrandy 1 + triple ½. Margarita dulce: borde de AZÚCAR y lemon twist.');
r('2', 'Collins', 'Tom Collins', 'collins', SH + 'gin:1,bar:fill,shake,strain,soda:top,g:flag',
  'Familia Collins: Tom = Gin, John = whiskey, Vodka Collins = vodka. Todos: bar mix, shake, TOP soda y flag.');
r('2', 'Collins', 'John Collins', 'collins', SH + 'whiskey:1,bar:fill,shake,strain,soda:top,g:flag', 'John es el hermano whiskey de Tom.');
r('2', 'Collins', 'Vodka Collins', 'collins', SH + 'vodka:1,bar:fill,shake,strain,soda:top,g:flag', 'El primo vodka de los Collins.');
r('2', 'Collins', 'Sloe Gin Fizz', 'collins', SH + 'sloe:1,bar:fill,shake,strain,soda:top,g:cherry',
  'FIZZ = burbujas (top soda). Sloe gin es rojo → cherry.');
r('2', 'Collins', 'Singapore Sling', 'collins', SH + 'gin:1,gren:dash,bar:fill,shake,strain,soda:top,cherryb:float,g:flag',
  'Singapur, en capas: gin + dash grenadine + bar mix, shake, top soda y al final FLOTA el cherry brandy. Flag.');
/* Muddled */
r('2', 'Muddled', 'Old Fashioned', 'rocks', 'sugar:1tsp+bitters:dash+soda:splash+g:orange+g:cherry,muddle,ice,whiskey|bourbon|scotch:1½',
  'A la antigua: PRIMERO se machaca (azúcar, bitters, splash soda, naranja y cereza), DESPUÉS hielo y AL FINAL el whiskey.');
r('2', 'Muddled', 'Caipirinha', 'rocks', 'limes:1+sugar:2tsp,muddle,ice,cachaca:1½',
  'Caipirinha = Cachaça (Brasil, "C" con C). 1 lima en 8 wedges + 2 tsp azúcar, machaca en el vaso.');
r('2', 'Muddled', 'Caipirosca', 'rocks', 'limes:1+sugar:2tsp,muddle,ice,vodka:1½', 'CaipiROSKA suena ruso → vodka.');
r('2', 'Muddled', 'Pisco Sour', 'highball', SH + 'pisco:1½+flime:1,shake,strain,egg:top,g:squeeze',
  'Pisco peruano 1½ + lime fresco 1, shake, y la "nube" de clara de huevo encima. Bitters opcional.');
r('2', 'Muddled', 'Mint Julep', 'highball', 'mint:8leaves+simple:1½tbsp,muddle,ice,bourbon:1½,bitters:¼tsp',
  'Julep = Derby de Kentucky: menta machacada + bourbon (Kentucky). 8 hojas, 1½ tbsp simple syrup.');
r('2', 'Muddled', 'Mojito', 'highball', 'sugar:1tsp+flime:½lime+mint:leaves,muddle,ice,rum:2,soda:top,g:mint',
  '"MO" de MOrder la menta: azúcar + jugo de ½ lima + menta, machaca, hielo, 2 oz de ron, top soda, hojita de menta.');

/* ───────── LECCIÓN 3 · Highballs (free pour, vaso con hielo) ───────── */
const HB = 'ice,';
r('3', 'Clásicos', 'Highball', 'highball', HB + 'whiskey:1,ginger:fill', 'El highball original = whiskey + Ginger ale.');
r('3', 'Clásicos', 'Presbyterian (Press)', 'highball', HB + 'whiskey:1,ginger:½fill+soda:½fill,g:twist', 'PRESS = "apretado" entre dos: ½ ginger ale y ½ soda, lemon twist.');
r('3', 'Clásicos', 'Gin Rickey', 'highball', HB + 'gin:1,flime:¼,soda:top,g:lime', 'Rickey se refresca: gin + lima fresca ¼ + top club soda + lime wedge.');
r('3', 'Clásicos', 'Scotch & Water / Soda', 'highball', HB + 'scotch:1,water|soda:fill', 'Lo que dice el nombre: scotch y agua (o soda).');
r('3', 'Clásicos', 'Seven & Seven', 'highball', HB + 'seven:1,up:fill', '7 & 7: Seagram\'s 7 + 7UP.');
r('3', 'Clásicos', 'Energy Drink', 'highball', HB + 'vodka:1,redbull:top', 'Vodka + top Red Bull.');
r('3', 'Clásicos', 'Gin / Vodka Tonic', 'highball', HB + 'gin|vodka:1,tonic:fill,g:lime', 'Tónica SIEMPRE con lime.');
r('3', 'Clásicos', 'Rum & Coke', 'highball', HB + 'rum:1,coke:fill', 'Lite rum + coca.');
r('3', 'Clásicos', 'Cuba Libre', 'highball', HB + 'rum:1,coke:fill,g:lime', 'Cuba LIBRE = Rum & Coke liberado con LIME (es un up-sale).');
r('3', 'Clásicos', 'Cubata', 'highball', HB + 'darkrum:1,coke:fill', 'Cubata = Cuba oscura: DARK rum en vez de light.');
r('3', 'Mules', 'Moscow Mule', 'highball|copper', HB + 'vodka:1½,flime:¼,gbeer:fill,g:limewheel', 'La mula de Moscú patea: vodka 1½ + lima ¼ + ginger BEER, en taza de cobre. Lime wheel y exprime una.');
r('3', 'Mules', 'Dark & Stormy', 'highball', HB + 'darkrum:1,gbeer:fill,g:lime', 'Noche OSCURA (dark rum) y TORMENTOSA (ginger beer). Aka Bermuda Mule.');
r('3', 'Orange juice', 'Screwdriver', 'highball', HB + 'vodka:1,oj:fill', 'Los obreros mezclaban vodka y OJ con un destornillador.');
r('3', 'Orange juice', 'Harvey Wallbanger', 'highball', HB + 'vodka:1,oj:fill,galliano:¼float', 'Harvey se golpea contra la pared: es un Screwdriver con ¼ de GALLIANO flotando encima.');
r('3', 'Orange juice', 'Fuzzy Navel', 'highball', HB + 'peach:1,oj:fill', 'Fuzzy = peludito como el durazno (peach schnapps) + navel orange.');
r('3', 'Orange juice', 'Hairy Navel', 'highball', HB + 'vodka:½+peach:½,oj:fill', 'HAIRY tiene más pelo que Fuzzy: le agrega vodka (½ + ½).');
r('3', 'Orange juice', 'Melon Ball', 'highball', HB + 'vodka:½+melon:½,oj:fill', 'Bola de melón: ½ vodka + ½ melon liqueur + OJ.');
r('3', 'Orange juice', 'Pearl Harbor', 'highball', HB + 'vodka:½+melon:½,pine:fill', 'Pearl Harbor está en Hawái → PIÑA. Mismo licor que el Melon Ball.');
r('3', 'Cranberry', 'Cape Cod', 'highball', HB + 'vodka:1,cran:fill,g:lime', 'Cape Cod = costa de los arándanos (cranberry) + lime.');
r('3', 'Cranberry', 'Bay Breeze', 'highball', HB + 'vodka:1,cran:½fill+pine:½fill', 'Las BRISAS: vodka + ½ cranberry + ½ otro jugo. BAY = piña (la bahía tropical).');
r('3', 'Cranberry', 'Sea Breeze', 'highball', HB + 'vodka:1,cran:½fill+grape:½fill', 'SEA = mar → grapefruit (toronja). "Sea-Grape".');
r('3', 'Cranberry', 'Madras', 'highball', HB + 'vodka:1,cran:½fill+oj:½fill', 'Madras (India) es color naranja → OJ.');
r('3', 'Cranberry', 'Sex on the Beach', 'highball', HB + 'vodka:½+peach:½,cran:fill+oj:fill', 'Playa al atardecer: ½ vodka + ½ peach, cranberry + OJ.');
r('3', 'Cranberry', 'Woo Woo', 'highball', HB + 'vodka:½+peach:½,cran:fill', 'Woo Woo = Sex on the Beach sin OJ.');
r('3', 'Tequila', 'Tequila Sunrise', 'highball', HB + 'tequila:1,oj:fill,gren:¼', 'AMANECER: cielo naranja (OJ) y el sol rojo (¼ grenadine) que baja al fondo.');
r('3', 'Tequila', 'Tequila Sunset', 'highball', HB + 'tequila:1,grape:fill,gren:¼', 'ATARDECER rosado: grapefruit + ¼ grenadine.');
r('3', 'Tequila', 'Paloma', 'highball', HB + 'tequila:1,grape:fill,soda:top,g:lime', 'Paloma (Spanish Dove): tequila + grapefruit + club soda (o grapefruit soda), lime.');
r('3', 'Grapefruit', 'Greyhound', 'highball', HB + 'vodka:1,grape:fill', 'El galgo gris corre tras la toronja: vodka + grapefruit.');
r('3', 'Grapefruit', 'Salty Dog', 'highball', 'rim:salt,' + HB + 'vodka:1,grape:fill', 'Perro SALADO = Greyhound con sal en el borde.');
r('3', 'Collins', 'Sloe Comfortable Screw', 'collins', HB + 'sloe:½+soco:½+vodka:½,oj:fill', 'SLOE (sloe gin) + COMFORTABLE (Southern Comfort) + SCREW (screwdriver: vodka + OJ).');
r('3', 'Collins', 'Alabama Slammer', 'collins', HB + 'soco:½+amaretto:½+sloe:½+vodka:½,oj:fill', 'Sloe Comfortable Screw + amaretto: S-A-S-V, cuatro medias onzas y OJ.');
r('3', 'Bloody', 'Bloody Mary', 'collins', HB + 'vodka:1,worc:dash+tabasco:dash+celsalt:dash+saltpep:dash,tomato:fill,g:lime|celery', 'Mary sangrienta: vodka + 4 dashes (Worcestershire, Tabasco, celery salt, sal y pimienta) + tomato. Lime o celery.');
r('3', 'Bloody', 'Red Snapper', 'collins', HB + 'gin:1,bmix:fill,g:lime|celery', 'Red Snapper = Bloody Mary de GIN.');
r('3', 'Bloody', 'Virgin Mary', 'collins', HB + 'bmix:fill,g:lime|celery', 'Virgen = sin alcohol: solo bloody mary mix.');
r('3', 'Bloody', 'Bloody Maria', 'collins', HB + 'tequila:1,bmix:fill,g:lime|celery', 'María es mexicana → tequila.');
r('3', 'Bloody', 'Michelada', 'collins', 'rim:chili,' + HB + 'flime:splash+worc:dash+tabasco:dash,clamato:½fill,mexbeer:fill,g:lime', 'Mexican Bloody Mary: borde de sal con chili, lima, Worcestershire, salsa picante, clamato y cerveza mexicana (shot de tequila opcional).');
r('3', 'Sin alcohol', 'Shirley Temple', 'collins', HB + 'up:fill,gren:splash,g:cherry', 'Shirley Temple (la niña) = 7UP + grenadine + cherry.');
r('3', 'Sin alcohol', 'Dirty Shirley', 'collins', HB + 'vodka:1,up:fill,gren:splash,g:cherry', 'Shirley se ensucia con 1 oz de vodka.');
r('3', 'Sin alcohol', 'Roy Rogers', 'collins', HB + 'coke:fill,gren:splash,g:cherry', 'Roy Rogers (el vaquero) toma Coca-Cola + grenadine.');
r('3', 'Marcas', 'Jack & Coke', 'highball', HB + 'jack:1,coke:fill', 'Jack Daniel\'s (Tennessee) + Coke.');
r('3', 'Marcas', 'Tanqueray & Tonic (T&T)', 'highball', HB + 'tanq:1,tonic:fill,g:lime', 'T&T: Tanqueray + Tonic + lime.');
r('3', 'Marcas', 'Absolut & Cranberry', 'highball', HB + 'absolut:1,cran:fill', 'Absolut (vodka sueco) + cranberry.');
r('3', 'Marcas', 'Crown & Water', 'highball', HB + 'crown:1,water:fill', 'Crown Royal = whisky canadiense.');
r('3', 'Marcas', 'J&B & Soda', 'highball', HB + 'jb:1,soda:fill', 'J&B es scotch. Lemon twist opcional.');
r('3', 'Marcas', 'Limon & Cranberry', 'highball', HB + 'limon:1,cran:fill,g:lime', 'Bacardí Limón + cranberry + lime.');
r('3', 'Marcas', 'Stoli Seabreeze', 'highball', HB + 'stoli:1,grape:½fill+cran:½fill', 'Una Sea Breeze con Stolichnaya.');
r('3', 'Marcas', 'Beam & Coke', 'highball', HB + 'beam:1,coke:fill', 'Jim Beam = bourbon.');
r('3', 'Marcas', 'Black & Water', 'highball', HB + 'jwblack:1,water:fill', 'Black = Johnnie Walker Black (scotch).');
r('3', 'Marcas', 'Myers & Coke', 'highball', HB + 'myers:1,coke:fill', 'Myers\'s = ron oscuro.');
r('3', 'Marcas', '101 & Coke', 'highball', HB + 'wt101:1,coke:fill', '101 = Wild Turkey 101 (bourbon).');
r('3', 'Marcas', 'CC & Water', 'highball', HB + 'cc:1,water:fill', 'CC = Canadian Club.');
r('3', 'Marcas', 'Malibu Bay Breeze', 'highball', HB + 'malibu:1,cran:½fill+pine:½fill', 'Bay Breeze con Malibu (coconut rum) en vez de vodka.');

/* ───────── LECCIÓN 4 · Creme drinks (shake para la espuma) ───────── */
r('4', 'Kahlúa', 'Kahlúa & Cream (Sombrero)', 'highball', HB + 'kahlua:1,hh:float', 'El SOMBRERO mexicano: Kahlúa (México) con un "sombrero" de half & half flotando (o shake).');
r('4', 'Kahlúa', 'White Russian', 'highball', HB + 'tin,vodka:½+kahlua:½,hh:fill,shake,strain', 'White Russian = Black Russian (vodka + Kahlúa) vestido de crema BLANCA.');
r('4', 'Kahlúa', 'Godchild', 'highball', HB + 'tin,vodka:½+amaretto:½,hh:fill,shake,strain', 'El AHIJADO del Godmother (vodka + amaretto) bañado en crema.');
r('4', 'Kahlúa', 'Toasted Almond', 'highball', HB + 'tin,amaretto:½+kahlua:½,hh:fill,shake,strain', 'Almendra (amaretto) TOSTADA (café: Kahlúa).');
r('4', 'Kahlúa', 'Roasted Toasted Almond', 'highball', HB + 'tin,vodka:½+kahlua:½+amaretto:½,hh:fill,shake,strain', 'Toasted Almond + vodka: tres medias.');
r('4', 'Cacao', 'Brandy Alexander', 'cocktail|highball', HB + 'tin,brandy:½+dcacao:½,hh:fill,shake,strain,g:nutmeg', 'Alejandro el Grande: Brandy + cacao OSCURO + crema, y nuez moscada encima. (El único con cacao oscuro.)');
r('4', 'Cacao', 'Grasshopper', 'cocktail|highball', HB + 'tin,gmenthe:½+wcacao:½,hh:fill,shake,strain', 'SALTAMONTES verde = menthe VERDE + cacao blanco.');
r('4', 'Cacao', 'Pink Squirrel', 'cocktail|highball', HB + 'tin,noyaux:½+wcacao:½,hh:fill,shake,strain', 'ARDILLA ROSADA: crème de noyaux (rosa, almendra) + cacao blanco.');
r('4', 'Cacao', 'Banshee', 'cocktail|highball', HB + 'tin,banana:½+wcacao:½,hh:fill,shake,strain', 'BAN-shee = BANana + cacao blanco.');
r('4', 'Cacao', 'Golden Cadillac', 'cocktail|highball', HB + 'tin,galliano:½+wcacao:½,hh:fill,shake,strain', 'Cadillac DORADO = Galliano (amarillo) + cacao blanco.');
r('4', 'Cacao', 'Pink Lady', 'cocktail|highball', HB + 'tin,gin:1,gren:dash,hh:fill,shake,strain', 'La dama rosada: gin + dash grenadine + crema.');

/* ───────── LECCIÓN 5 · Misceláneos (rocks) y up ───────── */
const RK = 'ice,';
r('5', 'Rocks', 'Black Russian', 'rocks', RK + 'vodka:1,kahlua:½', 'Ruso negro: vodka (ruso) + Kahlúa (negro). 1 + ½.');
r('5', 'Rocks', 'Mudd Slide', 'rocks', RK + 'vodka:1,kahlua:½,baileys:¼', 'Deslave de barro: Black Russian + ¼ Baileys.');
r('5', 'Rocks', 'Orgasm', 'rocks', RK + 'kahlua:½+amaretto:½+baileys:½', 'Tres medias: Kahlúa, amaretto y Baileys (K-A-B).');
r('5', 'Rocks', 'Screaming Orgasm', 'rocks', RK + 'vodka:½,kahlua:½+amaretto:½,baileys:¼', 'El que GRITA trae vodka: ½ vodka + ½ Kahlúa + ½ amaretto + ¼ Baileys.');
r('5', 'Rocks', 'Rusty Nail', 'rocks', RK + 'scotch:1,drambuie:½', 'Clavo OXIDADO: scotch + Drambuie (miel dorada color óxido).');
r('5', 'Rocks', 'Godfather', 'rocks', RK + 'scotch:1,amaretto:½', 'El PADRINO: scotch + amaretto italiano.');
r('5', 'Rocks', 'Godmother', 'rocks', RK + 'vodka:1,amaretto:½', 'La MADRINA cambia el scotch por vodka.');
r('5', 'Rocks', 'Incredible Hulk', 'rocks', RK + 'hennessy:1,hpnotiq:½', 'El Hulk es VERDE: Hennessy (ámbar) + Hpnotiq (azul) = verde.');
r('5', 'Rocks', 'Thug Passion', 'rocks', RK + 'courvoisier:1,alize:½', 'Alizé RED PASSION + Courvoisier (cognac).');
r('5', 'Up o rocks', 'Sazerac', 'rocks|cocktail', 'coat,mg,ice,rye|bourbon:1½,simple:½,bitters:2dash,stir,strain,g:twist', 'Nueva Orleans: COAT el vaso con absenta y bótala; mixing glass: rye/bourbon 1½ + simple ½ + 2 dashes bitters; stir, strain y twist.');
r('5', 'Up o rocks', 'Kamikaze', 'cocktail|rocks', 'mg,ice,vodka:1,triple:½,roses:¼,stir,strain', 'Kamikaze 1-½-¼: vodka, triple sec, Rose\'s. Stir & strain.');
r('5', 'Up o rocks', 'Stinger', 'cocktail|rocks', 'mg,ice,brandy:1,wmenthe:½,stir,strain', 'El AGUIJÓN pica a menta: brandy + crème de menthe BLANCA.');
r('5', 'Up o rocks', 'Negroni', 'cocktail|rocks', 'mg,ice,gin:½+campari:½+sweet:½,stir,strain,g:orange', 'NEGRONI = 1-1-1: ½ gin, ½ Campari, ½ sweet vermouth. Orange slice.');
r('5', 'Up o rocks', 'Boulevardier', 'cocktail|rocks', 'mg,ice,bourbon:1,campari:½+sweet:½,stir,strain,g:orange|twist', 'Negroni que se va al bulevar americano: cambia gin por BOURBON (1 oz).');
r('5', 'Up o rocks', 'Americano', 'collins', HB + 'campari:1,sweet:½,soda:top,g:orange|twist', 'Americano: Negroni sin gin, alargado con SODA (los americanos lo pedían más suave).');

/* ───────── LECCIÓN 5B · Martini madness (todos shaken & straight up) ───────── */
const MM = 'chill,tin,ice,';
r('5B', 'Martini madness', 'Cosmopolitan', 'cocktail', MM + 'citron:1½,cointreau:½,cran:¼,flime:¼,shake,strain,g:twist|lime', 'Cosmo rosado de Sex and the City: CITRON vodka 1½ + Cointreau ½ + cranberry ¼ + lime ¼.');
r('5B', 'Martini madness', 'Lemon Drop', 'cocktail', 'rim:sugar,' + MM + 'citron:1½,triple:½,bar:splash,shake,strain', 'Caramelo de limón: borde de AZÚCAR, citron vodka + triple sec + splash de bar mix.');
r('5B', 'Martini madness', 'Appletini (Sour Apple)', 'cocktail', MM + 'vodka:1½,sourapple:½,bar:splash,shake,strain,g:cherry|apple', 'Manzana verde: vodka + sour apple schnapps + splash bar mix. Cherry o apple slice.');
r('5B', 'Martini madness', 'French Martini', 'cocktail', MM + 'vodka:1½,chambord:½,pine:splash,shake,strain,g:twist', 'Francia → CHAMBORD (frambuesa francesa) + splash de piña.');
r('5B', 'Martini madness', 'Aviation', 'cocktail', MM + 'gin:1½,marasch:½,violette:¼,flemon:¼,shake,strain',
  'Tres azafatas en el avión: GINA (gin 1½), MARA (maraschino ½) y VIOLET (crème de violette ¼). Vuelan con LIMÓN fresco ¼.');
r('5B', 'Martini madness', 'Last Word', 'cocktail', MM + 'gin:½,marasch:½,chartreuse:½,flime:¼,shake,strain,g:twist',
  'La ÚLTIMA PALABRA de Violet: renunció. Gina y Mara se quedan, entra la nueva azafata VERDE (Green Chartreuse) y como es verde trae LIMA. Todas iguales: ½ + ½ + ½ + ¼ lime. Twist.');
r('5B', 'Populares', "Bee's Knees", 'cocktail', MM + 'gin:1½,flemon:¼,honey:¼,shake,strain,g:twist', 'Las rodillas de la ABEJA (lo mejor): gin + limón + MIEL.');
r('5B', 'Populares', 'Ward 8', 'cocktail', MM + 'rye:1½,flemon:½,oj:½,gren:¼,shake,strain,g:cherry', 'Distrito 8 de Boston: rye 1½ + ½ limón + ½ OJ + ¼ grenadine. Cherry.');
r('5B', 'Populares', 'Chocolatini', 'cocktail', MM + 'vodka:1½,godivad:½+godivaw:½,shake,strain,g:choc', 'Chocolate blanco y negro: Godiva dark ½ + Godiva white ½.');
r('5B', 'Populares', 'Espresso Martini', 'cocktail', MM + 'vodka:1½,espvodka:½,kahlua:¼,cream:splash,shake,strain', 'Triple café: vodka + espresso vodka + Kahlúa + splash de crema.');
r('5B', 'Populares', 'Razzatini', 'cocktail', MM + 'vodka:1½,chambord:½,bar:splash,shake,strain,g:raspberry', 'RAZZ = raspberry: Chambord + splash de bar mix, raspberry de garnish.');
r('5B', 'Populares', 'Blood & Sand', 'cocktail', MM + 'sweet:½+cherryb:½+scotch:½,bloodoj:½,shake,strain,g:peel', 'Película de toreros: SANGRE (Cherry Heering + blood orange) y ARENA (scotch). ½ de cada uno + 2 count de jugo.');

/* ───────── LECCIÓN 6 · Tropical & iced teas (collins con hielo) ───────── */
const IT = 'ice,tin,vodka:¼+gin:¼+rum:¼+tequila:¼+';
r('6', 'Iced teas', 'Long Island Iced Tea', 'collins', IT + 'triple:¼,bar:fill,shake,strain,coke:top,g:lemon', 'Las 5 básicas V-G-R-T-T ("Vamos Gente, Ríanse, Tomen Té"): ¼ de cada una. Long Island = top COCA (color té). Lemon.');
r('6', 'Iced teas', 'Electric Lemonade', 'collins', IT + 'triple:¼,bar:fill,shake,strain,up:top,g:lemon', 'Eléctrica = chispa de SPRITE.');
r('6', 'Iced teas', 'Blue Iced Tea', 'collins', IT + 'bcuracao:¼,bar:fill,shake,strain,up:top,g:lemon', 'BLUE: el triple sec se cambia por blue CURAÇAO, top 7UP.');
r('6', 'Iced teas', 'Long Beach Iced Tea', 'collins', IT + 'triple:¼,bar:fill,shake,strain,cran:top,g:lemon', 'Long BEACH: playa al atardecer → top CRANBERRY.');
r('6', 'Iced teas', 'Miami Iced Tea', 'collins', IT + 'peach:¼,bar:fill,shake,strain,cran:top', 'MIAMI: el triple se cambia por PEACH schnapps y top cranberry.');
r('6', 'Iced teas', 'Grateful Dead', 'collins', IT + 'bcuracao:¼,bar:fill,shake,strain,chambord:top', 'Grateful Dead: blue curaçao y top Chambord (morado: la banda).');
r('6', 'Iced teas', 'Purple Haze (Raz Tea)', 'collins', IT + 'triple:¼,bar:fill,shake,strain,chambord:¼float', 'Neblina MORADA: float de ¼ Chambord.');
r('6', 'Iced teas', 'Tokyo Iced Tea', 'collins', IT + 'triple:¼,bar:fill,shake,strain,melon:float', 'TOKYO → float de MIDORI (japonés).');
r('6', 'Iced teas', 'Florida Iced Tea', 'collins', IT + 'triple:¼,bar:fill,shake,strain,oj:top', 'Florida = naranjas → top OJ. (California = grapefruit, Hawaii = piña, Crackhead = Red Bull.)');
r('6', 'Frozen', 'Piña Colada', 'collins', 'ice,rum:1,coco:eq+pine:eq,blend|shake,g:cherry|pineapple', 'Piña Colada II: lite rum + partes iguales Coco López y piña. (I: rum + piña colada mix.)');
r('6', 'Frozen', 'Strawberry Daiquiri', 'collins', 'ice,rum:1,strawmix:fill,blend,g:strawberry', 'Frozen: lite rum + strawberry mix, a la licuadora, fresa.');
r('6', 'Frozen', 'Rum Runner', 'collins', 'ice,rum:1,blackberry:½+banana:½,gren:dash,oj:eq+bar:eq,blend|shake,g:flag', 'Contrabandista: rum + MORA (blackberry brandy) + PLÁTANO (banana) + dash grenadine + OJ y bar mix iguales. Flag (float 151 opcional).');
r('6', 'Frozen', 'Mai Tai', 'collins', 'ice,tin,rum:1+darkrum:1,flime|roses:¼,simple:¼,orgeat|noyaux:¼,shake,strain,g:mint|flag', '"Mai tai" = lo mejor (tahitiano): 1 light + 1 dark, ¼ lima, ¼ simple, ¼ orgeat (o crème de noya).');

/* ───────── LECCIÓN 7 · Shooters ───────── */
const CH = 'tin,ice,';
r('7', 'Layered', 'B-52', 'shot', 'layer,kahlua:eq,baileys:eq,grandm:eq', 'Bombardero B-52 de abajo hacia arriba K-B-G: Kahlúa, Baileys, Grand Marnier (el más ligero arriba).');
r('7', 'Layered', 'Blow Job (Deep Throat)', 'cordial', 'layer,kahlua:eq,baileys:eq,whip:top', 'Cordial glass en capas: Kahlúa, Baileys y crema batida.');
r('7', 'Layered', 'Slippery Nipple', 'shot', 'layer,sambuca:eq,baileys:eq', 'Resbaloso: sambuca abajo, Baileys arriba (o chill).');
r('7', 'Layered', 'Buttery Nipple', 'shot', 'layer,butters:eq,baileys:eq', 'Mantequilla: butterscotch + Baileys (o chill).');
r('7', 'Layered', 'Baby Guinness', 'shot', 'layer,kahlua:1,baileys:float', 'Mini Guinness: Kahlúa negro con "espuma" de Baileys flotando.');
r('7', 'Chilled', 'Chilled shot (Patrón o Cuervo)', 'shot', CH + 'patron|cuervo:1½,shake,strain', 'Shot frío: tequila agitado con hielo y colado.');
r('7', 'Chilled', 'Kamikaze shot', 'shot', CH + 'vodka:eq+triple:eq+roses:eq,shake,strain', 'Vodka + triple sec + Rose\'s, chill.');
r('7', 'Chilled', 'Sex on the Beach shot', 'shot', CH + 'vodka:eq+peach:eq+oj:eq+cran:eq,shake,strain', 'Vodka + peach + OJ + cranberry, chill.');
r('7', 'Chilled', 'Surfer on Acid', 'shot', CH + 'malibu:eq+jager:eq+pine:eq,shake,strain', 'El surfista: Malibu (playa) + Jäger + piña.');
r('7', 'Chilled', 'Washington Apple', 'shot', CH + 'crown:eq+sourapple:eq+cran:eq,shake,strain', 'Washington = estado de las manzanas: Crown Royal + sour apple + cranberry.');
r('7', 'Chilled', 'Watermelon', 'shot', CH + 'vodka:eq+melon:eq+cran:eq,shake,strain', 'Sandía: verde (Midori) por fuera, roja (cranberry) por dentro.');
r('7', 'Chilled', 'Gold Rush', 'shot', CH + 'goldsch:eq+cuervo:eq,shake,strain', 'Fiebre del ORO: Goldschläger + Cuervo GOLD.');
r('7', 'Chilled', 'Liquid Cocaine', 'shot', CH + 'jager:eq+rumple:eq+goldsch:eq,shake,strain', 'Jäger + Rumple Minze + Goldschläger.');
r('7', 'Chilled', 'Snake Bite', 'shot', CH + 'soco:eq+flime:eq,shake,strain', 'Mordida de serpiente: Southern Comfort + lime juice.');
r('7', 'Bombas', 'Jäger Bomb', 'collins', 'redbull:½fill,jager:1,drop', '½ collins de Red Bull y DROP el shot de Jäger.');
r('7', 'Bombas', 'Irish Car Bomb', 'collins', 'guinness:½fill,baileys:eq,irish:float,drop', '½ vaso de Guinness; shot de Baileys con floater de Irish whiskey, y DROP.');
r('7', 'Bombas', 'Mind Eraser', 'highball', 'ice,vodka:1,kahlua:½,soda:top', 'Borrador de mente: vodka + Kahlúa + top soda, se toma de un tirón con popote.');

/* ───────── LECCIÓN 8 · After dinner / vino & champagne / café ───────── */
r('8', 'After dinner', 'Cognac neat', 'snifter', 'cognac:1½', 'Cognac va en SNIFTER y generalmente NEAT (sin hielo).');
r('8', 'Champagne', 'Champagne Cocktail', 'flute', 'sugar:1tsp,bitters:dash,champ:fill,g:twist', 'Flute: cucharadita de azúcar + dash de Angostura + split de champagne + twist.');
r('8', 'Champagne', 'Mimosa', 'flute', 'oj:¼fill,champ:¾fill,g:orange|strawberry', 'Mimosa naranja: OJ y ¾ de champagne. Naranja o fresa.');
r('8', 'Champagne', 'Bellini', 'flute', 'peachj:¼fill,champ:¾fill', 'Bellini (pintor veneciano): durazno + ¾ champagne.');
r('8', 'Champagne', 'Kir Royal', 'flute', 'champ:fill,chambord:dash,g:twist', 'Kir REAL = con champagne (y dash de Chambord). Twist.');
r('8', 'Vino', 'Kir', 'wine', 'whitewine:fill,cassis:dash', 'Kir sencillo: vino blanco frío + dash de crème de cassis.');
r('8', 'Vino', 'Spritzer', 'collins', 'ice,whitewine:½fill,soda:fill,g:twist', 'Spritzer: ½ vino blanco de la casa + soda + twist.');
r('8', 'Vino', 'Sangria (wine cooler)', 'collins', 'ice,redwine:½fill,up:fill,g:lime', '½ vino tinto + 7UP + lime.');
r('8', 'Vino', 'Kalimotxo', 'wine|collins', 'redwine:fill,coke:top,g:lime|lemon', 'Vasco: vino tinto + Coca-Cola.');
r('8', 'Champagne', 'French 75', 'flute', 'chill,tin,ice,gin:1,flemon:¼,simple:¼,shake,dump,strain,champ:top,g:twist', 'Cañón francés de la 1.ª Guerra: gin 1 + lemon ¼ + simple ¼, shake, bota el hielo del flute, cuela y top champagne.');
r('8', 'Champagne', 'Negroni Sbagliato', 'flute', 'chill,mg,ice,sweet:½+campari:½,stir,dump,strain,prosecco:top,g:twist', 'Sbagliato = "equivocado": el Negroni donde el gin se cambió por prosecco.');
r('8', 'Vino', 'Aperol Spritz', 'wine', 'ice,aperol:1½,prosecco:½fill,soda:splash,g:orange', 'Spritz naranja: 1½ Aperol + espumoso + splash de soda + rodaja de naranja.');
r('8', 'Vino', 'New York Sour', 'highball', SH + 'whiskey:1,bar:fill,shake,strain,redwine:½float', 'Whiskey sour con sombrero de vino tinto flotando (sobre el dorso del bar spoon).');
r('8', 'Café', 'Irish Coffee', 'mug', 'sugar:2cubes,coffee:fill,stir,irish:1,cream:float', 'Irish Coffee ONE: vaso tibio, 2 cubos de azúcar, café, stir, 1 oz Irish whiskey y heavy cream flotando.');
r('8', 'Café', 'Keoke Coffee', 'mug', 'brandy:½+kahlua:½+dcacao:½,coffee:fill,whip:top', 'Keoke: brandy + Kahlúa + dark cacao, café y crema batida.');

/* ───────── EXTRA · Prohibición y populares ───────── */
r('X', 'Prohibición', 'Southside', 'cocktail', MM + 'gin:2,flime:1,simple:¾,mint:5leaves,shake,strain', 'La bebida de Al Capone (South Side de Chicago): gin 2, lime 1, simple ¾ y 5 hojas de menta.');
r('X', 'Prohibición', 'Corpse Reviver', 'cocktail', 'coat,tin,ice,gin:1,cointreau:½+lillet:½,flemon:¾,shake,strain', '"Revive muertos" (hair of the dog): gin 1, Cointreau ½, Lillet ½, lemon ¾ y un toque de absenta.');
r('X', 'Prohibición', 'Mary Pickford', 'cocktail', MM + 'rum:2,pine:2,gren:1tsp,shake,strain,g:cherry', 'La novia de América en La Habana: light rum 2 + piña 2 + cucharadita de grenadine. Cherry.');
r('X', 'Populares', 'Lynchburg Lemonade', 'collins', SH + 'jack:1,triple:½,bar:fill,shake,strain,soda:top,g:flag', 'Lynchburg (Tennessee) = Jack Daniel\'s + triple sec + bar mix + soda. Flag.');
r('X', 'Populares', 'Bahama Mama', 'collins', SH + 'rum:½+darkrum:½+goldrum:½,bar:eq+oj:eq+pine:eq,gren:splash,shake,strain', 'Tres rones (light, dark, gold) + partes iguales bar mix/OJ/piña + splash grenadine.');
r('X', 'Populares', 'Hurricane', 'collins', 'ice,myers:1½,pine:fill+oj:fill,gren:splash', 'Huracán: Myers\'s 1½ + piña + OJ + splash grenadine.');
r('X', 'Populares', 'Blue Hawaiian', 'highball', HB + 'malibu:½+bcuracao:½,pine:fill', 'Mar AZUL de Hawái: coconut rum + blue curaçao + piña.');
r('X', 'Populares', 'Zombie', 'collins', SH + 'rum:1+darkrum:1,gren:dash,flime:dash,bar:eq+oj:eq,shake,strain,g:flag', 'Zombie: lite + dark rum, dash grenadine, dash lime, bar mix y OJ.');
r('X', 'Populares', 'Brave Bull', 'rocks', RK + 'tequila:1,kahlua:½', 'El toro bravo: el Black Russian mexicano (tequila + Kahlúa).');
r('X', 'Populares', 'Orange Blossom', 'highball', HB + 'gin:1,oj:fill', 'Flor de azahar: gin + OJ.');

/* Chill the glass: hielo + soda en el vaso mientras preparas; se bota justo antes de colar. */
REC.forEach(r => { if (/(^|,)chill(,|$)/.test(r.steps) && !r.steps.includes('dump,strain')) r.steps = r.steps.replace(',strain', ',dump,strain'); });

/* Se pueden pedir straight up (copa) u on the rocks: el pedido lo dice */
REC.forEach(r => { const g = r.glass.split('|'); if (!r.two && g.length > 1 && g.includes('cocktail') && !/^(chill|coat)/.test(r.steps)) r.alt = true; });
