/* BarLab · ingredientes, speed rack, tipos de botella y marcas (fuente: libro ABC + fotos de Wikimedia Commons) */
const ING = {};
/* id: [nombre, inicial, color, grupo, forma, tipo] — grupo: A,B (speed rack), L (licores), K (marcas), C (cordials), M (mixers), X (vinos/otros) */
[
  ['vodka', 'Vodka', 'V', '#d6ecf3', 'A', 't', 'vodka'], ['gin', 'Gin', 'G', '#c6ead6', 'A', 't', 'gin'], ['rum', 'Rum (light)', 'R', '#f1e8c8', 'A', 't', 'rum'],
  ['whiskey', 'American whiskey', 'W', '#cc8a45', 'A', 't', 'whiskey'], ['bourbon', 'Bourbon', 'B', '#b8692e', 'A', 't', 'bourbon'], ['scotch', 'Scotch', 'S', '#9c5a26', 'A', 't', 'scotch'],
  ['dry', 'Dry vermouth', 'DV', '#dfe6ad', 'B', 't', 'dry'], ['sweet', 'Sweet vermouth', 'SV', '#8e2f2a', 'B', 't', 'sweet'], ['gren', 'Grenadine', 'GR', '#d63a55', 'B', 't', 'gren'],
  ['roses', "Rose's lime juice", 'RL', '#9fcf47', 'B', 't', 'roses'], ['triple', 'Triple sec', 'TS', '#f3dba8', 'B', 't', 'triple'], ['tequila', 'Tequila', 'T', '#ead99d', 'B', 't', 'tequila'],
  ['brandy', 'Brandy', 'BR', '#b06a35', 'L', 'r', 'brandy'], ['cognac', 'Cognac', 'CG', '#9c4f22', 'L', 'r', 'cognac'], ['darkrum', 'Dark rum', 'DR', '#6b3a1f', 'L', 't', 'rum'],
  ['goldrum', 'Gold rum', 'GR', '#c98d3c', 'L', 't', 'rum'], ['rum151', '151 rum', '151', '#b07434', 'L', 't', 'rum'], ['bacardi', 'Bacardí light', 'BC', '#eeeedc', 'L', 't', 'rum'],
  ['rye', 'Rye whiskey', 'RY', '#b8743a', 'L', 't', 'rye'], ['irish', 'Irish whiskey', 'IW', '#c5893f', 'L', 't', 'irish'], ['reposado', '1800 Reposado', '18', '#d9ab5f', 'L', 'q', 'tequila'],
  ['cachaca', 'Cachaça', 'CA', '#e2e8c5', 'L', 't', 'cachaca'], ['pisco', 'Pisco', 'PI', '#e3eeec', 'L', 't', 'pisco'], ['citron', 'Citron vodka', 'CV', '#f2f0b4', 'L', 't', 'vodka'],
  ['vanvodka', 'Vanilla vodka', 'VV', '#f2e6c8', 'L', 't', 'vodka'], ['espvodka', 'Espresso vodka', 'EV', '#4b2e22', 'L', 't', 'vodka'], ['seven', "Seagram's 7", '7', '#c99255', 'L', 't', 'whiskey'],
  ['lillet', 'Lillet', 'LI', '#ead79d', 'L', 's', 'lillet'], ['absinthe', 'Absinthe', 'AB', '#86c46e', 'L', 't', 'absinthe'],
  /* marcas (brand calls) */
  ['jack', "Jack Daniel's", 'JD', '#a8642c', 'K', 'q', 'whiskey'], ['tanq', 'Tanqueray', 'TQ', '#5daa62', 'K', 's', 'gin'], ['absolut', 'Absolut', 'AV', '#e1eef4', 'K', 'r', 'vodka'],
  ['crown', 'Crown Royal', 'CR', '#b97b3d', 'K', 'r', 'canadian'], ['beefeater', 'Beefeater', 'BE', '#d8ece0', 'K', 't', 'gin'], ['jb', 'J&B', 'JB', '#c49a45', 'K', 't', 'scotch'],
  ['limon', 'Bacardí Limón', 'BL', '#f4ef9a', 'K', 't', 'rum'], ['vo', "Seagram's VO", 'VO', '#bf8240', 'K', 't', 'canadian'], ['stoli', 'Stolichnaya', 'ST', '#e5ebf0', 'K', 't', 'vodka'],
  ['smirnoff', 'Smirnoff', 'SM', '#e8f1f4', 'K', 't', 'vodka'], ['beam', 'Jim Beam', 'JB', '#c07a3a', 'K', 'q', 'bourbon'], ['chivas', 'Chivas Regal', 'CH', '#b5743a', 'K', 'r', 'scotch'],
  ['dewars', "Dewar's", 'DW', '#c08542', 'K', 't', 'scotch'], ['jwblack', 'JW Black', 'JWB', '#b06a2c', 'K', 'q', 'scotch'], ['myers', "Myers's rum", 'MY', '#5c3119', 'K', 't', 'rum'],
  ['wt101', 'Wild Turkey 101', '101', '#b5682a', 'K', 't', 'bourbon'], ['cc', 'Canadian Club', 'CC', '#c58a46', 'K', 't', 'canadian'], ['malibu', 'Malibu', 'MA', '#f5f3ea', 'K', 'r', 'rum'],
  ['courvoisier', 'Courvoisier', 'CO', '#9a4c1f', 'K', 'r', 'cognac'], ['hennessy', 'Hennessy', 'HE', '#93461d', 'K', 'r', 'cognac'], ['finlandia', 'Finlandia', 'FI', '#e8f2f6', 'K', 't', 'vodka'],
  ['cutty', 'Cutty Sark', 'CS', '#c9a14d', 'K', 't', 'scotch'], ['martell', 'Martell', 'MT', '#9c5022', 'K', 'r', 'cognac'], ['patron', 'Patrón', 'PA', '#efe7c6', 'K', 'q', 'tequila'],
  ['cuervo', 'Cuervo Gold', 'CU', '#e2b450', 'K', 't', 'tequila'], ['jwred', 'JW Red', 'JWR', '#c27a31', 'K', 'q', 'scotch'],
  /* cordials / liqueurs */
  ['kahlua', 'Kahlúa', 'K', '#3f2418', 'C', 's', 'kahlua'], ['baileys', 'Baileys', 'BA', '#e9d7b8', 'C', 's', 'baileys'], ['amaretto', 'Amaretto', 'A', '#b9733a', 'C', 'q', 'amaretto'],
  ['grandm', 'Grand Marnier', 'GM', '#c4782f', 'C', 'r', 'grandm'], ['cointreau', 'Cointreau', 'CO', '#e9cf8f', 'C', 'q', 'cointreau'], ['galliano', 'Galliano', 'GL', '#f2d24a', 'C', 't', 'galliano'],
  ['peach', 'Peach schnapps', 'PS', '#f6c393', 'C', 't', 'peach'], ['melon', 'Melon liqueur (Midori)', 'ML', '#6ec85a', 'C', 't', 'melon'], ['sloe', 'Sloe gin', 'SG', '#b23d5b', 'C', 't', 'sloe'],
  ['soco', 'Southern Comfort', 'SC', '#d9893f', 'C', 't', 'soco'], ['drambuie', 'Drambuie', 'DB', '#c9852e', 'C', 'r', 'drambuie'], ['hpnotiq', 'Hpnotiq', 'HP', '#47b8d6', 'C', 't', 'hpnotiq'],
  ['alize', 'Alizé Red Passion', 'AZ', '#d9425a', 'C', 't', 'alize'], ['campari', 'Campari', 'CP', '#d8352f', 'C', 't', 'campari'], ['chambord', 'Chambord', 'CB', '#5b1f3d', 'C', 'r', 'chambord'],
  ['marasch', 'Maraschino liqueur', 'MR', '#eef0ea', 'C', 't', 'marasch'], ['violette', 'Crème de violette', 'VI', '#8a6bc1', 'C', 't', 'violette'], ['chartreuse', 'Green Chartreuse', 'CH', '#7fbf3f', 'C', 't', 'chartreuse'],
  ['sourapple', 'Sour apple schnapps', 'SA', '#9fe05a', 'C', 't', 'sourapple'], ['dcacao', 'Dark crème de cacao', 'DC', '#4f2f22', 'C', 't', 'cacao'], ['wcacao', 'White crème de cacao', 'WC', '#efe8d2', 'C', 't', 'cacao'],
  ['gmenthe', 'Green crème de menthe', 'GM', '#4fbf7a', 'C', 't', 'menthe'], ['wmenthe', 'White crème de menthe', 'WM', '#eef5ef', 'C', 't', 'menthe'], ['noyaux', 'Crème de noyaux', 'NY', '#e78aa5', 'C', 't', 'noyaux'],
  ['banana', 'Banana liqueur', 'BN', '#f0cf4f', 'C', 't', 'banana'], ['blackberry', 'Blackberry brandy', 'BB', '#5a1d3a', 'C', 't', 'blackberry'], ['bcuracao', 'Blue curaçao', 'BC', '#2f9be0', 'C', 't', 'curacao'],
  ['cherryb', 'Cherry brandy / Heering', 'CH', '#9e1f35', 'C', 't', 'cherryb'], ['frangelico', 'Frangelico', 'FR', '#c9893f', 'C', 's', 'frangelico'], ['jager', 'Jägermeister', 'JG', '#3a2218', 'C', 's', 'jager'],
  ['rumple', 'Rumple Minze', 'RM', '#eaf6f2', 'C', 't', 'rumple'], ['goldsch', 'Goldschläger', 'GS', '#f3e3a1', 'C', 't', 'goldsch'], ['butters', 'Butterscotch schnapps', 'BU', '#e9a548', 'C', 't', 'butters'],
  ['sambuca', 'Sambuca', 'SB', '#eef0f2', 'C', 't', 'sambuca'], ['aperol', 'Aperol', 'AP', '#f2662b', 'C', 't', 'aperol'], ['godivad', 'Godiva dark', 'GD', '#4a2a1c', 'C', 's', 'godiva'],
  ['godivaw', 'Godiva white', 'GW', '#f2e8d6', 'C', 's', 'godiva'],
  /* mixers */
  ['bar', 'Bar mix (sour)', 'BM', '#e8e27a', 'M', 'c', 'bar'], ['oj', 'Orange juice', 'OJ', '#f6a531', 'M', 'c', 'juice'], ['cran', 'Cranberry juice', 'CR', '#c93c62', 'M', 'c', 'juice'],
  ['pine', 'Pineapple juice', 'PJ', '#f0cf55', 'M', 'c', 'juice'], ['grape', 'Grapefruit juice', 'GF', '#f29a8a', 'M', 'c', 'juice'], ['tomato', 'Tomato juice', 'TJ', '#c8382b', 'M', 'c', 'juice'],
  ['bmix', 'Bloody Mary mix', 'BMM', '#b8352a', 'M', 'c', 'juice'], ['clamato', 'Clamato', 'CL', '#c9563e', 'M', 'c', 'juice'], ['hh', 'Half & half', 'HH', '#f7efe0', 'M', 'c', 'cream'],
  ['cream', 'Heavy cream', 'HC', '#fbf5e9', 'M', 'c', 'cream'], ['coke', 'Cola', 'CK', '#5b3426', 'M', 'n', 'soda'], ['up', '7UP / Sprite', '7U', '#bfe6b0', 'M', 'n', 'soda'],
  ['soda', 'Club soda', 'SO', '#d6eef4', 'M', 'n', 'soda'], ['tonic', 'Tonic water', 'TO', '#cfe6f2', 'M', 'n', 'soda'], ['ginger', 'Ginger ale', 'GA', '#e2c27f', 'M', 'n', 'soda'],
  ['gbeer', 'Ginger beer', 'GB', '#d8b867', 'M', 'n', 'soda'], ['redbull', 'Red Bull', 'RB', '#e8bf55', 'M', 'n', 'soda'], ['grapesoda', 'Grapefruit soda', 'GS', '#f2b7a3', 'M', 'n', 'soda'],
  ['water', 'Water', 'WA', '#dff1f6', 'M', 'n', 'soda'], ['flime', 'Fresh lime juice', 'FL', '#b8d86a', 'M', 'c', 'juice'], ['flemon', 'Fresh lemon juice', 'FLe', '#f3e27a', 'M', 'c', 'juice'],
  ['simple', 'Simple syrup', 'SS', '#eeeadb', 'M', 't', 'syrup'], ['sugar', 'Sugar', 'SU', '#f3efe6', 'M', 'c', 'sugar'], ['psugar', 'Powdered sugar', 'PSu', '#f8f6f0', 'M', 'c', 'sugar'],
  ['honey', 'Honey', 'HO', '#e8a93a', 'M', 'c', 'syrup'], ['egg', 'Egg white foam', 'EW', '#fbf6e6', 'M', 'c', 'egg'], ['bitters', 'Angostura bitters', 'AB', '#a5532c', 'M', 's', 'bitters'],
  ['obitters', 'Orange bitters', 'OB', '#d98c3a', 'M', 's', 'bitters'], ['olivej', 'Olive juice (brine)', 'OJu', '#bfc38a', 'M', 'c', 'brine'], ['worc', 'Worcestershire', 'WO', '#4a2618', 'M', 's', 'spice'],
  ['tabasco', 'Tabasco / hot sauce', 'TB', '#c8281e', 'M', 's', 'spice'], ['celsalt', 'Celery salt', 'CS', '#d9d3b5', 'M', 's', 'spice'], ['saltpep', 'Salt & pepper', 'S&P', '#9b9b9b', 'M', 's', 'spice'],
  ['peachj', 'Peach juice / purée', 'PeJ', '#f7b98a', 'M', 'c', 'juice'], ['bloodoj', 'Blood orange juice', 'BOJ', '#d4472f', 'M', 'c', 'juice'], ['pcmix', 'Piña colada mix', 'PC', '#f6efd0', 'M', 'c', 'mix'],
  ['coco', 'Coco López', 'CL', '#f8f3e5', 'M', 'n', 'mix'], ['strawmix', 'Strawberry mix', 'SM', '#e24a5b', 'M', 'c', 'mix'], ['orgeat', 'Orgeat syrup', 'OR', '#f1e5cf', 'M', 't', 'syrup'],
  ['mint', 'Mint leaves (muddle)', 'MI', '#5aa65a', 'M', 'c', 'herb'], ['whip', 'Whipped cream', 'WC', '#fffaf0', 'M', 'c', 'cream'],
  ['coffee', 'Hot coffee', 'CF', '#3b2116', 'M', 'n', 'coffee'], ['limes', 'Lime (8 wedges)', 'L8', '#9cd04f', 'M', 'c', 'fruit'],
  ['redwine', 'Red wine', 'RW', '#7a1f2b', 'X', 'w', 'wine'], ['whitewine', 'White wine', 'WW', '#efe3a1', 'X', 'w', 'wine'], ['champ', 'Champagne', 'CHA', '#f4e6a6', 'X', 'w', 'wine'],
  ['prosecco', 'Prosecco / sparkling', 'PR', '#efe2a0', 'X', 'w', 'wine'], ['beer', 'Beer', 'BE', '#e9b23f', 'X', 'n', 'beer'], ['guinness', 'Guinness', 'GU', '#2a1a14', 'X', 'n', 'beer'],
  ['mexbeer', 'Mexican beer', 'MB', '#efc04a', 'X', 'n', 'beer'], ['cassis', 'Crème de cassis', 'CC', '#4b1530', 'X', 's', 'cassis']
].forEach(([id, n, s, c, g, sh, t]) => { ING[id] = { id, n, s, c, g, sh, t }; });

/* Garnish ids */
const GAR = {
  olive: 'Olive', twist: 'Lemon twist', onions: '3 cocktail onions', cherry: 'Cherry', lime: 'Lime wedge', limewheel: 'Lime wheel', squeeze: 'Lime squeeze',
  flag: 'Flag (orange & cherry)', orange: 'Orange slice', lemon: 'Lemon wedge', mint: 'Mint leaves', nutmeg: 'Nutmeg', celery: 'Celery stick', strawberry: 'Strawberry',
  raspberry: 'Raspberry', choc: 'Chocolate shavings', apple: 'Apple slice', peel: 'Orange peel', whip: 'Whipped cream', pineapple: 'Pineapple wedge'
};
const GAR_SPR = { squeeze: 'lime', pineapple: 'lemon' };

/* Glassware: [nombre, capacidad oz] */
const GLASS = {
  cocktail: ['Cocktail (martini)', 5], rocks: ['Rocks', 8], highball: ['Highball', 10], collins: ['Collins', 12], flute: ['Champagne flute', 6], wine: ['Wine glass', 9],
  snifter: ['Brandy snifter', 6], shot: ['Shot glass', 1.75], cordial: ['Cordial', 2], mug: ['Irish coffee mug', 8], copper: ['Copper mug', 12]
};

/* Actions */
const ACT = {
  chill: ['Enfriar vaso', 'Hielo + soda para enfriar el vaso', 'chill'], tin: ['Tin (shaker)', 'Mixing tin grande', 'tin'], mg: ['Mixing glass', 'Vaso mezclador', 'mg'],
  ice: ['Hielo', 'Ice scoop: nunca con la mano ni con el vaso', 'ice'], shake: ['Shake', 'Agitar con fuerza', 'shake'], stir: ['Stir', 'Remover con bar spoon', 'stir'],
  strain: ['Strain / servir', 'Colar al vaso de servicio', 'strain'], muddle: ['Muddle', 'Machacar con el muddler', 'muddle'], blend: ['Blend', 'Licuadora (frozen)', 'blend'],
  'rim:salt': ['Rim sal', 'Escarchar el borde con sal', 'rimsalt'], 'rim:sugar': ['Rim azúcar', 'Escarchar el borde con azúcar', 'rimsugar'], 'rim:chili': ['Rim chili-sal', 'Borde de sal con chili', 'rimchili'],
  dump: ['Desechar', 'Throw out: botar el hielo y la soda (o el líquido) del vaso', 'dump'], coat: ['Coat & toss', 'Cubrir el vaso con el licor y botarlo', 'coat'], layer: ['Layer', 'Capas con el dorso del bar spoon', 'layer'],
  drop: ['Drop shot', 'Dejar caer el shot dentro del vaso', 'drop'], flame: ['Flamear', 'Encender el 151 (solo con supervisión)', 'flame']
};

/* Speed rack order (SOP del curso) */
const RACK_A = ['vodka', 'gin', 'rum', 'whiskey', 'bourbon', 'scotch'];
const RACK_B = ['dry', 'sweet', 'gren', 'roses', 'triple', 'tequila'];

/* Tipos de botella: descripción del libro + marcas famosas del tipo */
const TYPES = {
  vodka: { n: 'Vodka', d: 'Casi siempre de maíz, trigo o papa. Destilado a muy alta graduación y muy filtrado: incoloro, casi sin aroma ni sabor, sin añejar. El más versátil: mezcla con todo. Bebida nacional de Rusia.', b: ['smirnoff', 'titos', 'absolut', 'stoli', 'finlandia', 'ketel', 'greygoose', 'belvedere'] },
  gin: { n: 'Gin', d: 'Neutral spirits redestilados con bayas de enebro (juniper) y otros aromáticos: cilantro, raíz de angélica, corteza de cassia. Incoloro y sin añejar. Excelente base de cócteles.', b: ['tanqueray', 'beefeater', 'bombay', 'hendricks'] },
  rum: { n: 'Rum', d: 'Destilado de jugo de caña fermentado, melaza o una mezcla. Del blanco al muy oscuro. Light-bodied (el más popular; el oscuro es más dulce) y heavy-bodied (más dulce y punzante).', b: ['bacardi', 'bacardi_limon', 'captain', 'malibu', 'myers'] },
  whiskey: { n: 'American whiskey', d: 'Whiskey americano de mezcla (blended): straight whiskey + neutral grain spirits. Ligero. En la escuela es el whiskey del speed rack A (posición 4); la marca típica es Seagram\'s 7 (Call).', b: ['seven', 'jack'] },
  bourbon: { n: 'Bourbon', d: 'Mínimo 51 % maíz, hecho en EE.UU. Corn whiskey = mínimo 80 % maíz. Bonded: straight, añejado 4+ años, embotellado a 100 proof o más.', b: ['jimbeam', 'wt101', 'makers', 'woodford'] },
  scotch: { n: 'Scotch', d: 'De cebada, con sabor ahumado característico; importado de Escocia. Blended (ligero) vs single malt (100 % cebada malteada). Single malts: Highland/Speyside, Lowland, Islay.', b: ['jwred', 'jwblack', 'dewars', 'jb', 'chivas', 'cutty'] },
  dry: { n: 'Dry vermouth', d: 'Vino aperitivo (abre el apetito; se pide antes de comer). Blanco y seco. Va en Martinis y en las versiones Dry y Perfect.', b: ['martinidry'] },
  sweet: { n: 'Sweet vermouth', d: 'Vino aperitivo rojo y dulce. Va en Manhattans, Rob Roy, Negroni, Boulevardier y Americano.', b: ['martinirosso'] },
  gren: { n: 'Grenadine', d: 'Sirope rojo brillante para endulzar y dar color. Hecho de granada (también fresa y frambuesa).', b: ['grenadine'] },
  roses: { n: "Rose's lime juice", d: 'Jugo de lima endulzado (cordial). Va en Gimlet y Kamikaze. No confundir con fresh lime juice.', b: ['roses'] },
  triple: { n: 'Triple sec', d: 'Licor de naranja amarga (bitter orange). Versión premium: Cointreau; con cognac: Grand Marnier.', b: ['triplesec', 'cointreau', 'grandmarnier'] },
  tequila: { n: 'Tequila', d: 'Solo de agave azul, de dos regiones de México (alrededor del pueblo de Tequila y Tepatitlán). Blanco = ordinario; Añejo: 1+ año en roble blanco; Gold: 2–4 años.', b: ['cuervo', 'patron', 'r1800'] },
  brandy: { n: 'Brandy', d: 'El licor más antiguo. Destilado de mosto fermentado de uvas u otra fruta. "Brandy" a secas = de vino de uva. Grappa, Pisco (uva blanca) y Cognac son tipos de brandy.', b: ['hennessy'] },
  cognac: { n: 'Cognac', d: 'Brandy de la región de Cognac (Francia). Todos son Premium o más. Se sirve en snifter, generalmente neat. Clases: VS, VSOP, XO.', b: ['hennessy', 'courvoisier', 'remy', 'martell'] },
  canadian: { n: 'Canadian whisky', d: 'De granos (maíz, centeno, trigo o cebada), mezclado y añejado en Canadá 3 a 5 años.', b: ['crown', 'vo', 'cc'] },
  irish: { n: 'Irish whiskey', d: 'De cebada, importado de Irlanda. Single malt = solo cebada malteada.', b: ['jameson'] },
  rye: { n: 'Rye whiskey', d: 'Mínimo 51 % centeno (rye). Americano.', b: [] },
  cachaca: { n: 'Cachaça', d: 'De jugo de caña de azúcar (Brasil). Base de la Caipirinha.', b: [] },
  pisco: { n: 'Pisco', d: 'Brandy de uvas blancas. Base del Pisco Sour.', b: [] },
  lillet: { n: 'Lillet', d: 'Vino aperitivo amargo (aperitif wine). Va en el Vesper.', b: [] },
  absinthe: { n: 'Absinthe', d: 'Destilado anisado. En el Sazerac solo se usa para cubrir el vaso y se bota (sustitutos: Pernod o Herbsaint).', b: [] }
};
/* tipos de licores (cordials) con sabor del libro */
const CORD = {
  kahlua: 'Café (mexicano)', baileys: 'Irish whiskey, chocolate y crema', amaretto: 'Almendra (Disaronno)', grandm: 'Naranja y cognac', cointreau: 'Naranja',
  galliano: 'Regaliz y vainilla', peach: 'Durazno', melon: 'Melón', sloe: 'Endrina (sloeberry)', soco: 'Durazno, miel y bourbon', drambuie: 'Miel, scotch y hierbas',
  hpnotiq: 'Vodka, cognac y jugos de fruta', alize: 'Maracuyá (passion fruit)', campari: 'Bitter', chambord: 'Frambuesa negra', marasch: 'Cereza', violette: 'Violeta con brandy o base neutra',
  chartreuse: 'Hierbas amargas', sourapple: 'Manzana ácida', cacao: 'Chocolate', menthe: 'Menta', noyaux: 'Almendra (crème de almond)', banana: 'Plátano', blackberry: 'Mora',
  curacao: 'Naranja, azul', cherryb: 'Cereza (Cherry Heering)', frangelico: 'Avellana', jager: 'Hierbas y especias', rumple: 'Menta', goldsch: 'Canela', butters: 'Butterscotch (caramelo)',
  sambuca: 'Regaliz', aperol: 'Naranja amarga herbal', godiva: 'Chocolate (Bélgica)', cassis: 'Grosella negra (blackcurrant)'
};

/* Marcas: info para fichas. img = foto real recortada (Wikimedia Commons). tier = nivel de precio del libro */
const BRANDS = {
  smirnoff: { n: 'Smirnoff', t: 'vodka', img: 'smirnoff', tier: 'Call', o: 'Origen ruso; hoy de Diageo', id: 'Botella transparente alta; banda roja con letras blancas y escudo con dos águilas.', tip: 'SMIRnoff = "SMIRk" ruso: el escudo imperial lo delata.' },
  titos: { n: "Tito's Handmade", t: 'vodka', img: 'titos', tier: 'Call', o: 'Austin, Texas (EE.UU.)', id: 'Etiqueta de papel beige con letras cursivas marrones y tapa cobre.', tip: 'Tito es tejano: etiqueta color cartón, "hecha a mano".' },
  absolut: { n: 'Absolut', t: 'vodka', img: 'absolut', tier: 'Premium', o: 'Åhus, Suecia', id: 'Botella tipo frasco de farmacia, sin etiqueta de papel: letras azules impresas en el vidrio.', tip: 'Absolut = absolutamente transparente: el nombre está pintado en el vidrio.' },
  stoli: { n: 'Stolichnaya', t: 'vodka', tier: 'Premium', o: 'Rusia/Letonia', id: '—', tip: '' }, finlandia: { n: 'Finlandia', t: 'vodka', tier: 'Premium', o: 'Finlandia', id: '—', tip: '' },
  ketel: { n: 'Ketel One', t: 'vodka', tier: 'Premium', o: 'Países Bajos', id: '—', tip: '' }, greygoose: { n: 'Grey Goose', t: 'vodka', tier: 'Top shelf', o: 'Francia', id: 'Vidrio esmerilado con gansos volando.', tip: '' },
  belvedere: { n: 'Belvedere', t: 'vodka', tier: 'Top shelf', o: 'Polonia', id: '—', tip: '' },
  tanqueray: { n: 'Tanqueray', t: 'gin', img: 'tanqueray', tier: 'Call / Premium', o: 'Londres, Inglaterra (London Dry Gin)', id: 'Botella VERDE con forma de coctelera y sello rojo de cera arriba.', tip: 'T de Tanqueray = T de Tapa de coctelera verde.' },
  beefeater: { n: 'Beefeater', t: 'gin', tier: 'Call', o: 'Londres', id: 'Guardia de la Torre de Londres (beefeater) en la etiqueta.', tip: '' },
  bombay: { n: 'Bombay Sapphire', t: 'gin', img: 'bombay', tier: 'Premium', o: 'Inglaterra', id: 'Botella azul zafiro rectangular con retrato de la reina Victoria.', tip: 'Sapphire = zafiro azul.' },
  hendricks: { n: "Hendrick's", t: 'gin', tier: 'Premium', o: 'Escocia', id: '—', tip: '' },
  bacardi: { n: 'Bacardí (Carta Blanca / Superior)', t: 'rum', img: 'bacardi', tier: 'Call', o: 'Fundado en Santiago de Cuba (1862); hoy en Puerto Rico', id: 'Murciélago negro dentro de un círculo rojo.', tip: 'El murciélago de Bacardí vuela de noche en las fiestas.' },
  bacardi_limon: { n: 'Bacardí Limón', t: 'rum', img: 'bacardi_limon', tier: 'Call / Premium', o: 'Puerto Rico', id: 'Mismo murciélago, cuello y franja AMARILLOS.', tip: '' },
  captain: { n: 'Captain Morgan', t: 'rum', img: 'captain', tier: 'Call / Premium', o: 'Caribe', id: 'Un pirata (el Capitán) en la etiqueta; ron especiado oscuro.', tip: 'Spiced rum: el capitán pirata trae especias.' },
  malibu: { n: 'Malibu', t: 'rum', tier: 'Call', o: 'Caribe', id: 'Botella blanca opaca con palmeras.', tip: 'Coconut rum.' },
  myers: { n: "Myers's", t: 'rum', tier: 'Premium', o: 'Jamaica', id: 'Ron oscuro.', tip: '' },
  seven: { n: "Seagram's 7 Crown", t: 'whiskey', tier: 'Call', o: 'EE.UU.', id: '—', tip: 'Seven & Seven = Seagram\'s 7 + 7UP.' },
  jack: { n: "Jack Daniel's Old No. 7", t: 'whiskey', img: 'jack', tier: 'Premium', o: 'Lynchburg, Tennessee (Tennessee sour mash)', id: 'Botella CUADRADA con etiqueta negra y letras blancas.', tip: 'Jack viste de negro y es cuadrado.' },
  jimbeam: { n: 'Jim Beam', t: 'bourbon', img: 'jimbeam', tier: 'Call', o: 'Kentucky, EE.UU.', id: 'Etiqueta blanca con sello rojo y la "B"; letras negras KENTUCKY STRAIGHT BOURBON.', tip: 'Beam = rayo de luz blanca: etiqueta blanca.' },
  wt101: { n: 'Wild Turkey 101', t: 'bourbon', tier: 'Premium', o: 'Kentucky', id: 'Pavo salvaje en la etiqueta.', tip: '' }, makers: { n: "Maker's Mark", t: 'bourbon', tier: 'Premium & up', o: 'Kentucky', id: 'Cera roja que gotea en el cuello.', tip: '' },
  woodford: { n: 'Woodford Reserve', t: 'bourbon', tier: 'Premium & up', o: 'Kentucky', id: '—', tip: '' },
  jwred: { n: 'Johnnie Walker Red Label', t: 'scotch', img: 'jwred', tier: 'Call', o: 'Escocia', id: 'Botella cuadrada, etiqueta ROJA inclinada y el hombre caminando (Striding Man).', tip: 'JW = Johnnie Walker; Red = Call (el más barato de la familia).' },
  jwblack: { n: 'Johnnie Walker Black Label', t: 'scotch', img: 'jwblack', tier: 'Premium', o: 'Escocia', id: 'Igual de cuadrada, etiqueta NEGRA inclinada, 12 años.', tip: 'Black sube a Premium.' },
  dewars: { n: "Dewar's White Label", t: 'scotch', tier: 'Call', o: 'Escocia', id: '—', tip: '' }, jb: { n: 'J&B', t: 'scotch', tier: 'Call', o: 'Escocia', id: 'Etiqueta amarilla con letras rojas.', tip: '' },
  chivas: { n: 'Chivas Regal', t: 'scotch', tier: 'Premium', o: 'Escocia', id: '—', tip: '' }, cutty: { n: 'Cutty Sark', t: 'scotch', tier: 'Call', o: 'Escocia', id: 'Etiqueta amarilla con un velero.', tip: '' },
  martinidry: { n: 'Martini Extra Dry', t: 'dry', img: 'martinidry', tier: '—', o: 'Turín, Italia', id: 'Botella verde clara con el logo rojo de MARTINI y "EXTRA DRY".', tip: 'Dry = verde claro como el limón.' },
  martinirosso: { n: 'Martini Rosso', t: 'sweet', img: 'martinirosso', tier: '—', o: 'Turín, Italia', id: 'Botella oscura, cuello rosado, "ROSSO" (rojo).', tip: 'Rosso = rojo = sweet.' },
  grenadine: { n: 'Grenadine', t: 'gren', img: 'grenadine', tier: '—', o: '—', id: 'Sirope rojo intenso (esta es una marca cualquiera).', tip: '' },
  roses: { n: "Rose's Lime Juice", t: 'roses', img: 'roses', tier: '—', o: 'Marca desde 1867', id: 'Botella verde con relieve de hojas de lima.', tip: '' },
  triplesec: { n: 'Hiram Walker Triple Sec', t: 'triple', img: 'triplesec', tier: '—', o: 'EE.UU.', id: 'Etiqueta naranja con una naranja.', tip: '' },
  cointreau: { n: 'Cointreau', t: 'triple', img: 'cointreau', tier: '—', o: 'Francia', id: 'Botella CUADRADA ámbar con cinta roja en diagonal.', tip: 'Cointreau = triple sec de lujo (Golden Margarita).' },
  grandmarnier: { n: 'Grand Marnier', t: 'triple', img: 'grandmarnier', tier: '—', o: 'Francia', id: 'Botella redonda y bajita, cinta roja y sello de cera.', tip: 'Gran señor: naranja + cognac (Cadillac Margarita, B-52).' },
  cuervo: { n: 'Jose Cuervo Especial', t: 'tequila', img: 'cuervo', tier: 'Premium (Cuervo Gold)', o: 'Jalisco, México', id: 'Etiqueta blanca/amarilla con el cuervo y franja inferior azul (silver) o roja (gold).', tip: '' },
  patron: { n: 'Patrón', t: 'tequila', img: 'patron', tier: '—', o: 'Jalisco, México', id: 'Botella ancha de vidrio grueso con tapón de corcho redondo y una abeja.', tip: 'La abeja de Patrón.' },
  r1800: { n: '1800 Cuervo', t: 'tequila', tier: 'Top shelf', o: 'Jalisco, México', id: 'Botella en forma de pirámide.', tip: '1800 Reposado = Golden y Cadillac Margarita.' },
  hennessy: { n: 'Hennessy V.S.', t: 'cognac', img: 'hennessy', tier: 'Premium', o: 'Cognac, Francia', id: 'Botella de hombros redondos, etiqueta crema con viñas doradas y cuello dorado.', tip: 'Incredible Hulk = Hennessy + Hpnotiq.' },
  courvoisier: { n: 'Courvoisier', t: 'cognac', tier: 'Premium', o: 'Francia', id: '—', tip: 'Thug Passion = Courvoisier + Alizé.' }, remy: { n: 'Rémy Martin', t: 'cognac', tier: 'Premium', o: 'Francia', id: '—', tip: '' },
  martell: { n: 'Martell', t: 'cognac', tier: 'Premium', o: 'Francia', id: '—', tip: '' },
  crown: { n: 'Crown Royal', t: 'canadian', tier: 'Premium Canadian', o: 'Canadá', id: 'Botella con forma de corona en bolsa morada.', tip: '' }, vo: { n: "Seagram's VO", t: 'canadian', tier: 'Call / Premium', o: 'Canadá', id: '—', tip: '' },
  cc: { n: 'Canadian Club', t: 'canadian', tier: 'Call', o: 'Canadá', id: '—', tip: '' }, jameson: { n: 'Jameson', t: 'irish', tier: 'Call', o: 'Irlanda', id: 'Botella verde.', tip: '' },
  kahlua: { n: 'Kahlúa', t: 'kahlua', img: 'kahlua', tier: 'Cordial', o: 'Veracruz, México', id: 'Botella oscura con etiqueta amarilla en arco y letras rojas.', tip: 'Café mexicano: la etiqueta parece un portal colonial.' },
  baileys: { n: "Baileys Irish Cream", t: 'baileys', img: 'baileys', tier: 'Cordial', o: 'Irlanda', id: 'Botella negra alargada, etiqueta roja y un paisaje verde.', tip: '' },
  disaronno: { n: 'Disaronno (amaretto)', t: 'amaretto', img: 'disaronno', tier: 'Cordial', o: 'Saronno, Italia', id: 'Botella cuadrada de vidrio "cincelado", tapa negra CUADRADA.', tip: 'Amaretto = almendra.' },
  galliano: { n: 'Galliano', t: 'galliano', img: 'galliano', tier: 'Cordial', o: 'Livorno, Italia', id: 'La más ALTA y delgada del bar (cónica), líquido amarillo.', tip: 'Galliano es tan alto que flota encima (Harvey Wallbanger).' },
  midori: { n: 'Midori', t: 'melon', img: 'midori', tier: 'Cordial', o: 'Japón', id: 'Vidrio texturizado con líquido verde neón.', tip: 'Midori = "verde" en japonés.' },
  chambord: { n: 'Chambord', t: 'chambord', img: 'chambord', tier: 'Cordial', o: 'Francia', id: 'Botella ESFÉRICA con una corona dorada encima.', tip: 'Una esfera real francesa = frambuesa negra.' },
  socomfort: { n: 'Southern Comfort', t: 'soco', img: 'socomfort', tier: 'Cordial', o: 'Nueva Orleans, EE.UU.', id: 'Botella acanalada, etiqueta crema con un barco de vapor y una casa del sur.', tip: '' },
  frangelico: { n: 'Frangelico', t: 'frangelico', img: 'frangelico', tier: 'Cordial', o: 'Piamonte, Italia', id: 'Botella con forma de MONJE con cordón blanco.', tip: 'El monje recoge avellanas.' },
  jager: { n: 'Jägermeister', t: 'jager', img: 'jager', tier: 'Cordial', o: 'Alemania', id: 'Botella verde oscuro, ciervo con una cruz entre los cuernos.', tip: 'Jäger = cazador: el ciervo.' },
  campari: { n: 'Campari', t: 'campari', img: 'campari', tier: 'Cordial', o: 'Milán, Italia', id: 'Líquido rojo; etiqueta azul con CAMPARI en blanco.', tip: 'Negroni, Boulevardier, Americano.' }
};
