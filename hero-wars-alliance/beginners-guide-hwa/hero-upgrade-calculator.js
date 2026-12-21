(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const language = document.documentElement.lang.toLowerCase().split('-')[0];
  const numberLocales = { pt: 'pt-BR', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', ja: 'ja-JP', ru: 'ru-RU', ko: 'ko-KR', pl: 'pl-PL' };
  const format = new Intl.NumberFormat(numberLocales[language] ?? 'en-US', { useGrouping: 'always' });
  const portuguese = {
    'Check {field}. Enter a whole number from {min} to {max}.': 'Revise o campo “{field}”. Digite um número inteiro de {min} a {max}.',
    'Choose a target at or above the current value.': 'Escolha um valor desejado igual ou superior ao atual.',
    'Level': 'Nível',
    'EXP to target': 'EXP até o nível desejado',
    'EXP in your potions': 'EXP das poções em estoque',
    'EXP still needed': 'EXP que falta',
    'Big potions to buy': 'Poções grandes a comprar',
    'Estimated purchase gold': 'Custo estimado em ouro',
    'Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.':
      'Estimativa de compra a {gold} de ouro por Poção Grande de EXP ({xp} EXP), arredondada para cima. O estoque da loja varia conforme o nível da equipe.',
    'Skill level': 'Nível da habilidade',
    'Gold required': 'Ouro necessário',
    'Skill points needed': 'Pontos de habilidade necessários',
    'Maximum skill level': 'Nível máximo da habilidade',
    'Each upgrade uses one skill point. The first level is granted when the skill unlocks.':
      'Cada melhoria usa um ponto de habilidade. Você recebe o primeiro nível ao desbloquear a habilidade.',
    '{start} → {end} stars': '{start} → {end} estrelas',
    'Evolution gold': 'Ouro para evolução',
    'Soul Stones required': 'Pedras da Alma necessárias',
    'Soul Stones on hand': 'Pedras da Alma em estoque',
    'Still to collect': 'Faltam coletar',
    'Use Soul Stones for the same hero. These are standard evolution costs before boosters.':
      'Use Pedras da Alma do mesmo herói. Os custos são os da evolução comum, sem bônus.',
    'Skin level': 'Nível da skin',
    'Skin Stones required': 'Pedras de Skin necessárias',
    'Matching stones on hand': 'Pedras do tipo certo em estoque',
    'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.':
      'O cálculo soma as Pedras de Skin usadas nos níveis. Obtenha a skin de Campeã separadamente.',
    'Use Skin Stones that match the hero’s primary stat.': 'Use Pedras de Skin do atributo principal do herói.',
    'Class Rune': 'Runa de Classe',
    'Rune Spheres required': 'Esferas de Runa necessárias',
    'Milestones to complete': 'Etapas a concluir',
    'Required level of all five glyphs at target': 'Nível exigido dos cinco glifos para a etapa desejada',
    'Each milestone applies once per hero. The first requires all five glyphs at level 40.':
      'Cada etapa é concluída uma vez por herói. A primeira exige os cinco glifos no nível 40.',
    'Glyph level': 'Nível do glifo',
    'Rune Stones required': 'Pedras de Runa necessárias',
    'Stones per glyph': 'Pedras por glifo',
    'Glyphs to upgrade': 'Glifos a melhorar',
    'Class Rune milestones required at target': 'Etapas da Runa de Classe exigidas para o nível desejado',
    'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.':
      'Acima do nível 40, cada melhoria da Runa de Classe aumenta o limite em cinco níveis. Selecione Etapas da Runa de Classe para calcular as Esferas de Runa.',
    'Artifact stars': 'Estrelas do artefato',
    'Chaos Cores required': 'Núcleos do Caos necessários',
    'Artifact fragments required': 'Fragmentos de artefato necessários',
    'Use fragments for the specific artifact you are evolving.': 'Use os fragmentos do artefato que você está evoluindo.',
    'Artifact level': 'Nível do artefato',
    'Artifact {material} required': 'Material de artefato necessário ({material})',
    '{color} {material}': '{material} · cor {color}',
    'Essence': 'Essência',
    'Scrolls': 'Pergaminhos',
    'White': 'branca',
    'Green': 'verde',
    'Blue': 'azul',
    'Purple': 'violeta',
    'Orange': 'laranja',
    'Collect the amount shown for each material color.': 'Colete a quantidade indicada para cada cor de material.',
    'Relic costs are unavailable. Reload the page to get the latest upgrade data.':
      'Os custos de relíquias estão indisponíveis. Recarregue a página para obter os dados mais recentes.',
    'Level 1 (unlock)': 'Nível 1 (desbloqueio)',
    'Relic level': 'Nível da relíquia',
    'Relic Shards required': 'Fragmentos de Relíquia necessários',
    'Individual shards to unlock': 'Fragmentos individuais para desbloquear',
    'Individual or universal shards for upgrades': 'Fragmentos individuais ou universais para as melhorias',
    'Shard cost by level': 'Custo em fragmentos por nível',
    'Gift level': 'Nível da Dádiva dos Elementos',
    'Sparks of Power required': 'Faíscas de Poder necessárias',
    'Sparks on hand': 'Faíscas em estoque',
    'Sparks still needed': 'Faíscas que faltam',
    'Upgrading titans earns Sparks of Power for your heroes.': 'Melhore seus titãs para ganhar Faíscas de Poder para os heróis.',
    'Total team EXP at target': 'EXP total de equipe no nível desejado',
    'Estimated days to target': 'Dias estimados até o nível desejado',
    'Team level': 'Nível da equipe',
    'Team EXP still needed': 'EXP de equipe que falta',
    'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.':
      'Missões da campanha e missões diárias dão EXP de equipe. Informe sua média diária para estimar quanto tempo falta.',
    'Check your entries': 'Revise os valores informados',
    'This skill can reach level {max}.': 'Esta habilidade pode chegar ao nível {max}.',
    'Please select the hero-upgrade-costs.json file from this page’s folder.':
      'Selecione o arquivo hero-upgrade-costs.json na pasta desta página.',
    'Upgrade data could not be loaded. Reload the page or select its data file below.':
      'Não foi possível carregar os custos das melhorias. Recarregue a página ou selecione o arquivo de dados abaixo.'
  };
  const spanish = {
    'Check {field}. Enter a whole number from {min} to {max}.': 'Revisa el campo «{field}». Introduce un número entero entre {min} y {max}.',
    'Choose a target at or above the current value.': 'Elige un valor objetivo igual o superior al actual.',
    'Level': 'Nivel',
    'EXP to target': 'EXP hasta el nivel objetivo',
    'EXP in your potions': 'EXP de las pociones disponibles',
    'EXP still needed': 'EXP pendiente',
    'Big potions to buy': 'Pociones grandes que comprar',
    'Estimated purchase gold': 'Coste estimado en oro',
    'Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.':
      'El cálculo usa un precio de {gold} de oro por poción grande de EXP ({xp} EXP) y redondea el número de pociones hacia arriba. Las existencias de la tienda varían según el nivel del equipo.',
    'Skill level': 'Nivel de la habilidad',
    'Gold required': 'Oro necesario',
    'Skill points needed': 'Puntos de habilidad necesarios',
    'Maximum skill level': 'Nivel máximo de la habilidad',
    'Each upgrade uses one skill point. The first level is granted when the skill unlocks.':
      'Cada mejora consume un punto de habilidad. Obtienes el primer nivel al desbloquear la habilidad.',
    '{start} → {end} stars': '{start} → {end} estrellas',
    'Evolution gold': 'Oro para la evolución',
    'Soul Stones required': 'Piedras de alma necesarias',
    'Soul Stones on hand': 'Piedras de alma disponibles',
    'Still to collect': 'Piedras pendientes',
    'Use Soul Stones for the same hero. These are standard evolution costs before boosters.':
      'Usa piedras de alma del mismo héroe. Los costes corresponden a la evolución estándar sin bonificaciones.',
    'Skin level': 'Nivel del aspecto',
    'Skin Stones required': 'Piedras de aspecto necesarias',
    'Matching stones on hand': 'Piedras del tipo correspondiente disponibles',
    'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.':
      'El cálculo suma las piedras de aspecto que se gastan al subir de nivel. Consigue el aspecto de Campeón por separado.',
    'Use Skin Stones that match the hero’s primary stat.': 'Usa piedras de aspecto del atributo principal del héroe.',
    'Class Rune': 'Runa de clase',
    'Rune Spheres required': 'Esferas de runa necesarias',
    'Milestones to complete': 'Etapas pendientes',
    'Required level of all five glyphs at target': 'Nivel exigido de los cinco glifos para la etapa objetivo',
    'Each milestone applies once per hero. The first requires all five glyphs at level 40.':
      'Cada etapa se completa una vez por héroe. La primera exige que los cinco glifos estén al nivel 40.',
    'Glyph level': 'Nivel del glifo',
    'Rune Stones required': 'Piedras de runa necesarias',
    'Stones per glyph': 'Piedras por glifo',
    'Glyphs to upgrade': 'Glifos que mejorar',
    'Class Rune milestones required at target': 'Etapas de la runa de clase necesarias para el nivel objetivo',
    'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.':
      'Por encima del nivel 40, cada mejora de la runa de clase aumenta el límite en cinco niveles. Selecciona Etapas de la runa de clase para calcular las esferas de runa necesarias.',
    'Artifact stars': 'Estrellas del artefacto',
    'Chaos Cores required': 'Núcleos del caos necesarios',
    'Artifact fragments required': 'Fragmentos de artefacto necesarios',
    'Use fragments for the specific artifact you are evolving.': 'Usa fragmentos del artefacto que estás evolucionando.',
    'Artifact level': 'Nivel del artefacto',
    'Artifact {material} required': 'Material de artefacto necesario ({material})',
    '{color} {material}': '{material} · color {color}',
    'Essence': 'Esencia',
    'Scrolls': 'Pergaminos',
    'White': 'blanco',
    'Green': 'verde',
    'Blue': 'azul',
    'Purple': 'violeta',
    'Orange': 'naranja',
    'Collect the amount shown for each material color.': 'Reúne la cantidad indicada para cada color de material.',
    'Relic costs are unavailable. Reload the page to get the latest upgrade data.':
      'Los costes de las reliquias no están disponibles. Recarga la página para obtener los datos más recientes.',
    'Level 1 (unlock)': 'Nivel 1 (desbloqueo)',
    'Relic level': 'Nivel de la reliquia',
    'Relic Shards required': 'Fragmentos de reliquia necesarios',
    'Individual shards to unlock': 'Fragmentos individuales para el desbloqueo',
    'Individual or universal shards for upgrades': 'Fragmentos individuales o universales para las mejoras',
    'Shard cost by level': 'Coste en fragmentos por nivel',
    'Gift level': 'Nivel del Don de los Elementos',
    'Sparks of Power required': 'Chispas de poder necesarias',
    'Sparks on hand': 'Chispas disponibles',
    'Sparks still needed': 'Chispas pendientes',
    'Upgrading titans earns Sparks of Power for your heroes.': 'Mejora tus titanes para conseguir chispas de poder para tus héroes.',
    'Total team EXP at target': 'EXP total de equipo en el nivel objetivo',
    'Estimated days to target': 'Días estimados hasta el nivel objetivo',
    'Team level': 'Nivel del equipo',
    'Team EXP still needed': 'EXP de equipo pendiente',
    'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.':
      'Las misiones de campaña y las misiones diarias otorgan EXP de equipo. Introduce tu media diaria para estimar cuánto tiempo te falta.',
    'Check your entries': 'Revisa los valores introducidos',
    'This skill can reach level {max}.': 'Esta habilidad puede alcanzar el nivel {max}.',
    'Please select the hero-upgrade-costs.json file from this page’s folder.':
      'Selecciona el archivo hero-upgrade-costs.json de la carpeta de esta página.',
    'Upgrade data could not be loaded. Reload the page or select its data file below.':
      'No se han podido cargar los costes de las mejoras. Recarga la página o selecciona el archivo de datos a continuación.'
  };
  const german = {
    'Check {field}. Enter a whole number from {min} to {max}.': 'Prüfe das Feld „{field}“. Gib eine ganze Zahl von {min} bis {max} ein.',
    'Choose a target at or above the current value.': 'Wähle einen Zielwert, der mindestens dem aktuellen Wert entspricht.',
    'Level': 'Stufe',
    'EXP to target': 'EP bis zur Zielstufe',
    'EXP in your potions': 'EP aus deinen Tränken',
    'EXP still needed': 'Noch benötigte EP',
    'Big potions to buy': 'Zu kaufende große EP-Tränke',
    'Estimated purchase gold': 'Geschätzte Goldkosten',
    'Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.':
      'Ein großer EP-Trank ({xp} EP) kostet in dieser Schätzung {gold} Gold. Die Anzahl wird auf ganze Tränke aufgerundet. Das Angebot im Shop hängt von deiner Teamstufe ab.',
    'Skill level': 'Fähigkeitsstufe',
    'Gold required': 'Benötigtes Gold',
    'Skill points needed': 'Benötigte Fähigkeitspunkte',
    'Maximum skill level': 'Maximale Fähigkeitsstufe',
    'Each upgrade uses one skill point. The first level is granted when the skill unlocks.':
      'Jede Verbesserung kostet einen Fähigkeitspunkt. Die erste Stufe erhältst du beim Freischalten der Fähigkeit.',
    '{start} → {end} stars': '{start} → {end} Sterne',
    'Evolution gold': 'Gold für die Sternentwicklung',
    'Soul Stones required': 'Benötigte Seelensteine',
    'Soul Stones on hand': 'Vorhandene Seelensteine',
    'Still to collect': 'Noch zu sammeln',
    'Use Soul Stones for the same hero. These are standard evolution costs before boosters.':
      'Verwende die Seelensteine des jeweiligen Helden. Die Berechnung verwendet die Standardkosten ohne Booster.',
    'Skin level': 'Skin-Stufe',
    'Skin Stones required': 'Benötigte Skin-Steine',
    'Matching stones on hand': 'Vorhandene passende Skin-Steine',
    'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.':
      'Die Berechnung umfasst die Skin-Steine für die Stufenaufstiege. Den Champion-Skin erhältst du separat.',
    'Use Skin Stones that match the hero’s primary stat.': 'Verwende Skin-Steine, die zum Hauptattribut des Helden passen.',
    'Class Rune': 'Klassenrune',
    'Rune Spheres required': 'Benötigte Runensphären',
    'Milestones to complete': 'Verbleibende Ausbaustufen',
    'Required level of all five glyphs at target': 'Erforderliche Stufe aller fünf Glyphen für die gewünschte Ausbaustufe',
    'Each milestone applies once per hero. The first requires all five glyphs at level 40.':
      'Jede Ausbaustufe gilt einmal pro Held. Für die erste müssen alle fünf Glyphen auf Stufe 40 sein.',
    'Glyph level': 'Glyphenstufe',
    'Rune Stones required': 'Benötigte Runensteine',
    'Stones per glyph': 'Steine pro Glyphe',
    'Glyphs to upgrade': 'Zu verbessernde Glyphen',
    'Class Rune milestones required at target': 'Benötigte Ausbaustufen der Klassenrune',
    'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.':
      'Ab Stufe 40 erhöht jeder Ausbau der Klassenrune die maximale Glyphenstufe um fünf. Wähle „Ausbaustufen der Klassenrune“, um die benötigten Runensphären zu berechnen.',
    'Artifact stars': 'Artefaktsterne',
    'Chaos Cores required': 'Benötigte Chaoskerne',
    'Artifact fragments required': 'Benötigte Artefaktfragmente',
    'Use fragments for the specific artifact you are evolving.': 'Verwende die Fragmente des Artefakts, das du weiterentwickeln möchtest.',
    'Artifact level': 'Artefaktstufe',
    'Artifact {material} required': 'Benötigtes Artefaktmaterial ({material})',
    '{color} {material}': '{material} · {color}',
    'Essence': 'Essenz',
    'Scrolls': 'Schriftrollen',
    'Metal': 'Metall',
    'White': 'Weiß',
    'Green': 'Grün',
    'Blue': 'Blau',
    'Purple': 'Violett',
    'Orange': 'Orange',
    'Collect the amount shown for each material color.': 'Sammle für jede Materialfarbe die angegebene Menge.',
    'Relic costs are unavailable. Reload the page to get the latest upgrade data.':
      'Die Reliktkosten sind nicht verfügbar. Lade die Seite neu, um die aktuellen Kostendaten abzurufen.',
    'Level 1 (unlock)': 'Stufe 1 (Freischaltung)',
    'Relic level': 'Reliktstufe',
    'Relic Shards required': 'Benötigte Reliktfragmente',
    'Individual shards to unlock': 'Heldenspezifische Fragmente zum Freischalten',
    'Individual or universal shards for upgrades': 'Heldenspezifische oder universelle Fragmente für Verbesserungen',
    'Shard cost by level': 'Fragmentkosten pro Stufe',
    'Gift level': 'Stufe der Gabe der Elemente',
    'Sparks of Power required': 'Benötigte Kraftfunken',
    'Sparks on hand': 'Vorhandene Kraftfunken',
    'Sparks still needed': 'Noch benötigte Kraftfunken',
    'Upgrading titans earns Sparks of Power for your heroes.': 'Wenn du Titanen verbesserst, erhältst du Kraftfunken für deine Helden.',
    'Total team EXP at target': 'Gesamte Team-EP auf der Zielstufe',
    'Estimated days to target': 'Geschätzte Tage bis zur Zielstufe',
    'Team level': 'Teamstufe',
    'Team EXP still needed': 'Noch benötigte Team-EP',
    'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.':
      'Kampagnenmissionen und tägliche Aufgaben geben Team-EP. Gib deinen Tagesdurchschnitt ein, um die benötigte Zeit zu schätzen.',
    'Check your entries': 'Prüfe deine Eingaben',
    'This skill can reach level {max}.': 'Diese Fähigkeit kann Stufe {max} erreichen.',
    'Please select the hero-upgrade-costs.json file from this page’s folder.':
      'Wähle die Datei hero-upgrade-costs.json aus dem Ordner dieser Seite.',
    'Upgrade data could not be loaded. Reload the page or select its data file below.':
      'Die Kostendaten konnten nicht geladen werden. Lade die Seite neu oder wähle unten die Datendatei aus.'
  };
  const french = {
    'Check {field}. Enter a whole number from {min} to {max}.': 'Vérifiez le champ « {field} ». Saisissez un nombre entier de {min} à {max}.',
    'Choose a target at or above the current value.': 'Choisissez une valeur cible supérieure ou égale à la valeur actuelle.',
    'Level': 'Niveau',
    'EXP to target': 'EXP jusqu’au niveau cible',
    'EXP in your potions': 'EXP de vos potions',
    'EXP still needed': 'EXP restante',
    'Big potions to buy': 'Grandes potions d’EXP à acheter',
    'Estimated purchase gold': 'Coût estimé en or',
    'Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.':
      'L’estimation se base sur un prix de {gold} pièces d’or par grande potion d’EXP ({xp} EXP) et arrondit le nombre de potions à l’entier supérieur. Le stock de la boutique varie selon le niveau d’équipe.',
    'Skill level': 'Niveau de compétence',
    'Gold required': 'Or nécessaire',
    'Skill points needed': 'Points de compétence nécessaires',
    'Maximum skill level': 'Niveau maximal de la compétence',
    'Each upgrade uses one skill point. The first level is granted when the skill unlocks.':
      'Chaque amélioration coûte un point de compétence. Le premier niveau est acquis au déblocage de la compétence.',
    '{start} → {end} stars': '{start} → {end} étoiles',
    'Evolution gold': 'Or nécessaire à l’évolution',
    'Soul Stones required': 'Pierres d’âme nécessaires',
    'Soul Stones on hand': 'Pierres d’âme disponibles',
    'Still to collect': 'Encore à obtenir',
    'Use Soul Stones for the same hero. These are standard evolution costs before boosters.':
      'Utilisez les pierres d’âme du héros concerné. Le calcul applique les coûts d’évolution standard, avant tout bonus.',
    'Skin level': 'Niveau de l’apparence',
    'Skin Stones required': 'Pierres d’apparence nécessaires',
    'Matching stones on hand': 'Pierres du type requis disponibles',
    'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.':
      'Le calcul inclut uniquement les pierres d’apparence dépensées pour monter de niveau. L’apparence de champion s’obtient séparément.',
    'Use Skin Stones that match the hero’s primary stat.': 'Utilisez les pierres d’apparence qui correspondent à la caractéristique principale du héros.',
    'Class Rune': 'Rune de classe',
    'Rune Spheres required': 'Sphères runiques nécessaires',
    'Milestones to complete': 'Paliers à franchir',
    'Required level of all five glyphs at target': 'Niveau requis pour les cinq glyphes au palier cible',
    'Each milestone applies once per hero. The first requires all five glyphs at level 40.':
      'Chaque palier se franchit une fois par héros. Pour le premier, les cinq glyphes doivent être au niveau 40.',
    'Glyph level': 'Niveau des glyphes',
    'Rune Stones required': 'Pierres runiques nécessaires',
    'Stones per glyph': 'Pierres par glyphe',
    'Glyphs to upgrade': 'Glyphes à améliorer',
    'Class Rune milestones required at target': 'Paliers de la rune de classe requis pour le niveau cible',
    'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.':
      'Au-delà du niveau 40, chaque amélioration de la rune de classe relève la limite des glyphes de cinq niveaux. Sélectionnez « Paliers de la rune de classe » pour calculer le nombre de sphères runiques nécessaires.',
    'Artifact stars': 'Étoiles de l’artefact',
    'Chaos Cores required': 'Noyaux du Chaos nécessaires',
    'Artifact fragments required': 'Fragments d’artefact nécessaires',
    'Use fragments for the specific artifact you are evolving.': 'Utilisez les fragments de l’artefact que vous faites évoluer.',
    'Artifact level': 'Niveau de l’artefact',
    'Artifact {material} required': 'Matériau d’artefact nécessaire ({material})',
    '{color} {material}': '{material} · {color}',
    'Essence': 'Essence',
    'Scrolls': 'Parchemins',
    'Metal': 'Métal',
    'White': 'Blanc',
    'Green': 'Vert',
    'Blue': 'Bleu',
    'Purple': 'Violet',
    'Orange': 'Orange',
    'Collect the amount shown for each material color.': 'Rassemblez la quantité indiquée pour chaque couleur.',
    'Relic costs are unavailable. Reload the page to get the latest upgrade data.':
      'Les coûts des reliques sont indisponibles. Rechargez la page pour obtenir les dernières données.',
    'Level 1 (unlock)': 'Niveau 1 (déblocage)',
    'Relic level': 'Niveau de la relique',
    'Relic Shards required': 'Fragments de relique nécessaires',
    'Individual shards to unlock': 'Fragments propres au héros pour le déblocage',
    'Individual or universal shards for upgrades': 'Fragments propres au héros ou universels pour les améliorations',
    'Shard cost by level': 'Coût en fragments par niveau',
    'Gift level': 'Niveau du Don des éléments',
    'Sparks of Power required': 'Étincelles de puissance nécessaires',
    'Sparks on hand': 'Étincelles disponibles',
    'Sparks still needed': 'Étincelles restantes',
    'Upgrading titans earns Sparks of Power for your heroes.': 'Améliorez vos titans pour gagner des étincelles de puissance pour vos héros.',
    'Total team EXP at target': 'EXP d’équipe totale au niveau cible',
    'Estimated days to target': 'Nombre de jours estimé pour atteindre le niveau cible',
    'Team level': 'Niveau d’équipe',
    'Team EXP still needed': 'EXP d’équipe restante',
    'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.':
      'Les missions de campagne et les quêtes quotidiennes rapportent de l’EXP d’équipe. Indiquez votre moyenne quotidienne pour estimer la durée.',
    'Check your entries': 'Vérifiez votre saisie',
    'This skill can reach level {max}.': 'Cette compétence peut atteindre le niveau {max}.',
    'Please select the hero-upgrade-costs.json file from this page’s folder.':
      'Sélectionnez le fichier hero-upgrade-costs.json dans le dossier de cette page.',
    'Upgrade data could not be loaded. Reload the page or select its data file below.':
      'Impossible de charger les données. Rechargez la page ou sélectionnez le fichier de données ci-dessous.'
  };
  const japanese = {
    'Check {field}. Enter a whole number from {min} to {max}.': '「{field}」を確認してください。{min}から{max}までの整数を入力します。',
    'Choose a target at or above the current value.': '現在の値以上の目標値を選んでください。',
    'Level': 'レベル',
    'EXP to target': '目標レベルまでに必要な経験値',
    'EXP in your potions': '手持ちのポーションで得られる経験値',
    'EXP still needed': '不足している経験値',
    'Big potions to buy': '購入が必要な大経験値ポーションの数',
    'Estimated purchase gold': '購入に必要なゴールドの目安',
    'Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.':
      '大経験値ポーション（経験値{xp}）1個あたり{gold}ゴールドで見積もり、必要な個数の端数は切り上げています。ショップの在庫はチームレベルによって異なります。',
    'Skill level': 'スキルレベル',
    'Gold required': '必要なゴールド',
    'Skill points needed': '必要なスキルポイント',
    'Maximum skill level': 'スキルの最大レベル',
    'Each upgrade uses one skill point. The first level is granted when the skill unlocks.':
      'スキル強化1回につき、スキルポイントを1消費します。スキルは解放時にレベル1になります。',
    '{start} → {end} stars': '星{start} → 星{end}',
    'Evolution gold': '進化に必要なゴールド',
    'Soul Stones required': '必要なソウルストーン',
    'Soul Stones on hand': '手持ちのソウルストーン',
    'Still to collect': 'あと必要な数',
    'Use Soul Stones for the same hero. These are standard evolution costs before boosters.':
      '進化させるヒーロー本人のソウルストーンを使います。表示されるのは、ブースターを適用する前の標準的な進化コストです。',
    'Skin level': 'スキンレベル',
    'Skin Stones required': '必要なスキンストーン',
    'Matching stones on hand': '手持ちの対応するスキンストーン',
    'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.':
      '計算に含まれるのは、レベルアップに使うスキンストーンだけです。チャンピオンスキン本体は別途入手してください。',
    'Use Skin Stones that match the hero’s primary stat.': 'ヒーローのメインステータスに対応するスキンストーンを使います。',
    'Class Rune': 'クラスルーン',
    'Rune Spheres required': '必要なルーンスフィア',
    'Milestones to complete': '残りの強化段階数',
    'Required level of all five glyphs at target': '目標の強化段階で5つすべてのグリフに必要なレベル',
    'Each milestone applies once per hero. The first requires all five glyphs at level 40.':
      '各強化段階はヒーロー1人につき1回達成できます。最初の段階に進むには、5つすべてのグリフをレベル40にする必要があります。',
    'Glyph level': 'グリフレベル',
    'Rune Stones required': '必要なルーンストーン',
    'Stones per glyph': 'グリフ1つあたりのルーンストーン',
    'Glyphs to upgrade': '強化するグリフの数',
    'Class Rune milestones required at target': '目標レベルに必要なクラスルーンの強化段階数',
    'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.':
      'レベル40を超えてグリフのレベル上限を5ずつ引き上げるには、そのたびにクラスルーンを1段階強化する必要があります。必要なルーンスフィアを計算するには、「クラスルーンの強化段階」を選びます。',
    'Artifact stars': 'アーティファクトの星の数',
    'Chaos Cores required': '必要なカオスコア',
    'Artifact fragments required': '必要なアーティファクトの欠片',
    'Use fragments for the specific artifact you are evolving.': '進化させるアーティファクトに対応する欠片を使います。',
    'Artifact level': 'アーティファクトレベル',
    'Artifact {material} required': '必要なアーティファクト素材（{material}）',
    '{color} {material}': '{color}の{material}',
    'Essence': 'エッセンス',
    'Scrolls': '巻物',
    'Metal': 'メタル',
    'White': '白',
    'Green': '緑',
    'Blue': '青',
    'Purple': '紫',
    'Orange': 'オレンジ',
    'Collect the amount shown for each material color.': '素材は色ごとに、表示された数を集めます。',
    'Relic costs are unavailable. Reload the page to get the latest upgrade data.':
      'レリックの強化コストを取得できません。最新の強化データを取得するには、ページを再読み込みしてください。',
    'Level 1 (unlock)': 'レベル1（解放）',
    'Relic level': 'レリックレベル',
    'Relic Shards required': '必要なレリックの欠片',
    'Individual shards to unlock': '解放に必要なヒーロー専用の欠片',
    'Individual or universal shards for upgrades': '強化に必要なヒーロー専用または共通の欠片',
    'Shard cost by level': 'レベルごとに必要な欠片の数',
    'Gift level': 'エレメントギフトのレベル',
    'Sparks of Power required': '必要なパワースパーク',
    'Sparks on hand': '手持ちのパワースパーク',
    'Sparks still needed': '不足しているパワースパーク',
    'Upgrading titans earns Sparks of Power for your heroes.': 'タイタンを強化すると、ヒーローに使えるパワースパークを獲得できます。',
    'Total team EXP at target': '目標レベル到達時の累計チーム経験値',
    'Estimated days to target': '目標レベルまでの日数の目安',
    'Team level': 'チームレベル',
    'Team EXP still needed': 'あと必要なチーム経験値',
    'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.':
      'キャンペーンミッションとデイリークエストでは、チーム経験値を獲得できます。1日あたりに獲得する経験値の平均を入力すると、必要な日数の目安がわかります。',
    'Check your entries': '入力内容を確認してください',
    'This skill can reach level {max}.': 'このスキルはレベル{max}まで強化できます。',
    'Please select the hero-upgrade-costs.json file from this page’s folder.':
      'このページと同じフォルダーにあるhero-upgrade-costs.jsonを選んでください。',
    'Upgrade data could not be loaded. Reload the page or select its data file below.':
      '強化データを読み込めませんでした。ページを再読み込みするか、下からデータファイルを選んでください。'
  };
  const russian = {
    'Check {field}. Enter a whole number from {min} to {max}.': 'Проверьте поле «{field}». Введите целое число от {min} до {max}.',
    'Choose a target at or above the current value.': 'Выберите значение не ниже текущего.',
    'Level': 'Уровень',
    'EXP to target': 'Опыт до цели',
    'EXP in your potions': 'Опыт в ваших зельях',
    'EXP still needed': 'Недостающий опыт',
    'Big potions to buy': 'Сколько больших зелий купить',
    'Estimated purchase gold': 'Примерная стоимость в золоте',
    'Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.': 'Расчёт по цене {gold} золота за большое зелье опыта ({xp} опыта). Количество зелий округлено вверх до целого. Ассортимент магазина зависит от уровня команды.',
    'Skill level': 'Уровень умения',
    'Gold required': 'Требуется золота',
    'Skill points needed': 'Требуется очков умений',
    'Maximum skill level': 'Максимальный уровень умения',
    'Each upgrade uses one skill point. The first level is granted when the skill unlocks.': 'На каждое улучшение уходит одно очко умения. Первый уровень даётся при открытии умения.',
    '{start} → {end} stars': 'Звёзды: {start} → {end}',
    'Evolution gold': 'Золото на эволюцию',
    'Soul Stones required': 'Требуется камней души',
    'Soul Stones on hand': 'Камни души в наличии',
    'Still to collect': 'Осталось собрать',
    'Use Soul Stones for the same hero. These are standard evolution costs before boosters.': 'Используйте камни души этого же героя. Указана стандартная стоимость эволюции без усилителей.',
    'Skin level': 'Уровень облика',
    'Skin Stones required': 'Требуется камней облика',
    'Matching stones on hand': 'Подходящие камни в наличии',
    'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.': 'Учитываются только камни облика, потраченные на уровни. Сам облик чемпиона нужно получить отдельно.',
    'Use Skin Stones that match the hero’s primary stat.': 'Используйте камни облика, соответствующие основной характеристике героя.',
    'Class Rune': 'Классовая руна',
    'Rune Spheres required': 'Требуется рунных сфер',
    'Milestones to complete': 'Этапов до цели',
    'Required level of all five glyphs at target': 'Необходимый уровень всех пяти символов на целевом этапе',
    'Each milestone applies once per hero. The first requires all five glyphs at level 40.': 'Каждый этап проходится один раз для каждого героя. Для первого все пять символов должны достичь уровня 40.',
    'Glyph level': 'Уровень символа',
    'Rune Stones required': 'Требуется рунных камней',
    'Stones per glyph': 'Камней на один символ',
    'Glyphs to upgrade': 'Символов для улучшения',
    'Class Rune milestones required at target': 'Необходимые этапы классовой руны для целевого уровня',
    'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.': 'После уровня 40 для повышения предела на каждые пять уровней нужно улучшить классовую руну. Выберите «Этапы классовой руны», чтобы рассчитать затраты рунных сфер.',
    'Artifact stars': 'Звёзды артефакта',
    'Chaos Cores required': 'Требуется ядер хаоса',
    'Artifact fragments required': 'Требуется фрагментов артефакта',
    'Use fragments for the specific artifact you are evolving.': 'Используйте фрагменты именно того артефакта, который развиваете.',
    'Artifact level': 'Уровень артефакта',
    'Artifact {material} required': 'Необходимый материал артефакта: {material}',
    '{color} {material}': '{material} · {color}',
    'Essence': 'Эссенция',
    'Scrolls': 'Свитки',
    'Metal': 'Металл',
    'White': 'Белый',
    'Green': 'Зелёный',
    'Blue': 'Синий',
    'Purple': 'Фиолетовый',
    'Orange': 'Оранжевый',
    'Collect the amount shown for each material color.': 'Соберите указанное количество материалов каждого цвета.',
    'Relic costs are unavailable. Reload the page to get the latest upgrade data.': 'Данные о стоимости реликвий недоступны. Обновите страницу, чтобы загрузить актуальные данные.',
    'Level 1 (unlock)': 'Уровень 1 (открытие)',
    'Relic level': 'Уровень реликвии',
    'Relic Shards required': 'Требуется осколков реликвии',
    'Individual shards to unlock': 'Именные осколки для открытия',
    'Individual or universal shards for upgrades': 'Именные или универсальные осколки для улучшений',
    'Shard cost by level': 'Затраты осколков по уровням',
    'Gift level': 'Уровень дара',
    'Sparks of Power required': 'Требуется искр мощи',
    'Sparks on hand': 'Искры в наличии',
    'Sparks still needed': 'Недостающие искры',
    'Upgrading titans earns Sparks of Power for your heroes.': 'Улучшая титанов, вы получаете искры мощи для героев.',
    'Total team EXP at target': 'Суммарный опыт команды на целевом уровне',
    'Estimated days to target': 'Примерное число дней до цели',
    'Team level': 'Уровень команды',
    'Team EXP still needed': 'Недостающий опыт команды',
    'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.': 'Опыт команды дают за миссии кампании и ежедневные задания. Введите среднее количество опыта за день, чтобы оценить срок.',
    'Check your entries': 'Проверьте введённые данные',
    'This skill can reach level {max}.': 'Максимальный уровень этого умения — {max}.',
    'Please select the hero-upgrade-costs.json file from this page’s folder.': 'Выберите файл hero-upgrade-costs.json из папки этой страницы.',
    'Upgrade data could not be loaded. Reload the page or select its data file below.': 'Не удалось загрузить данные об улучшениях. Обновите страницу или выберите файл данных ниже.'
  };
  const korean = {
    'Check {field}. Enter a whole number from {min} to {max}.': '{field} 항목을 확인하세요. {min}~{max} 사이의 정수를 입력하세요.',
    'Choose a target at or above the current value.': '현재 값 이상의 목표를 선택하세요.',
    'Level': '레벨',
    'EXP to target': '목표까지 필요한 경험치',
    'EXP in your potions': '보유 물약의 경험치',
    'EXP still needed': '부족한 경험치',
    'Big potions to buy': '구매할 대형 물약 수',
    'Estimated purchase gold': '예상 구매 골드',
    'Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.': '대형 경험치 물약 1개(경험치 {xp})당 {gold}골드로 계산하며 물약 수는 정수로 올림합니다. 상점 재고는 팀 레벨에 따라 다릅니다.',
    'Skill level': '스킬 레벨',
    'Gold required': '필요 골드',
    'Skill points needed': '필요 스킬 포인트',
    'Maximum skill level': '최대 스킬 레벨',
    'Each upgrade uses one skill point. The first level is granted when the skill unlocks.': '강화할 때마다 스킬 포인트 1개를 사용합니다. 첫 레벨은 스킬 해제 시 부여됩니다.',
    '{start} → {end} stars': '별 {start}개 → {end}개',
    'Evolution gold': '진화 비용(골드)',
    'Soul Stones required': '필요 영혼석',
    'Soul Stones on hand': '보유 영혼석',
    'Still to collect': '추가로 모을 수량',
    'Use Soul Stones for the same hero. These are standard evolution costs before boosters.': '같은 영웅의 영혼석을 사용하세요. 부스터 적용 전의 기본 진화 비용입니다.',
    'Skin level': '스킨 레벨',
    'Skin Stones required': '필요 스킨 스톤',
    'Matching stones on hand': '보유 중인 해당 스톤',
    'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.': '레벨을 올리는 데 쓰는 스킨 스톤만 계산합니다. 챔피언 스킨은 별도로 획득하세요.',
    'Use Skin Stones that match the hero’s primary stat.': '영웅의 주 능력치에 맞는 스킨 스톤을 사용하세요.',
    'Class Rune': '클래스 룬',
    'Rune Spheres required': '필요 룬 구체',
    'Milestones to complete': '완료할 단계 수',
    'Required level of all five glyphs at target': '목표 단계에 필요한 문양 5개 각각의 레벨',
    'Each milestone applies once per hero. The first requires all five glyphs at level 40.': '각 단계는 영웅마다 한 번씩 적용됩니다. 첫 단계에서는 문양 5개가 모두 레벨 40이어야 합니다.',
    'Glyph level': '문양 레벨',
    'Rune Stones required': '필요 룬석',
    'Stones per glyph': '문양당 룬석',
    'Glyphs to upgrade': '강화할 문양 수',
    'Class Rune milestones required at target': '목표 레벨에 필요한 클래스 룬 단계',
    'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.': '레벨 40부터 상한을 5레벨씩 높일 때마다 클래스 룬을 강화해야 합니다. 필요한 룬 구체를 계산하려면 클래스 룬 강화 단계를 선택하세요.',
    'Artifact stars': '아티팩트 별 등급',
    'Chaos Cores required': '필요 혼돈의 코어',
    'Artifact fragments required': '필요 아티팩트 조각',
    'Use fragments for the specific artifact you are evolving.': '진화시키려는 아티팩트의 전용 조각을 사용하세요.',
    'Artifact level': '아티팩트 레벨',
    'Artifact {material} required': '아티팩트 강화에 필요한 재료: {material}',
    '{color} {material}': '{color} {material}',
    'Essence': '정수',
    'Scrolls': '두루마리',
    'Metal': '금속',
    'White': '흰색',
    'Green': '녹색',
    'Blue': '파란색',
    'Purple': '보라색',
    'Orange': '주황색',
    'Collect the amount shown for each material color.': '색상별로 표시된 수량만큼 재료를 모으세요.',
    'Relic costs are unavailable. Reload the page to get the latest upgrade data.': '유물 비용을 불러올 수 없습니다. 페이지를 새로고침해 최신 육성 데이터를 받으세요.',
    'Level 1 (unlock)': '레벨 1(해제)',
    'Relic level': '유물 레벨',
    'Relic Shards required': '필요 유물 조각',
    'Individual shards to unlock': '해제에 필요한 영웅 전용 조각',
    'Individual or universal shards for upgrades': '강화에 필요한 영웅 전용 또는 범용 조각',
    'Shard cost by level': '레벨별 조각 비용',
    'Gift level': '선물 레벨',
    'Sparks of Power required': '필요한 힘의 불꽃',
    'Sparks on hand': '보유 불꽃',
    'Sparks still needed': '부족한 불꽃',
    'Upgrading titans earns Sparks of Power for your heroes.': '타이탄을 강화하면 영웅에게 쓸 힘의 불꽃을 얻습니다.',
    'Total team EXP at target': '목표 레벨의 누적 팀 경험치',
    'Estimated days to target': '목표까지 예상 일수',
    'Team level': '팀 레벨',
    'Team EXP still needed': '부족한 팀 경험치',
    'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.': '캠페인 임무와 일일 퀘스트를 완료하면 팀 경험치를 얻습니다. 소요 기간을 계산하려면 하루 평균 획득량을 입력하세요.',
    'Check your entries': '입력값을 확인하세요',
    'This skill can reach level {max}.': '이 스킬은 최대 레벨 {max}까지 올릴 수 있습니다.',
    'Please select the hero-upgrade-costs.json file from this page’s folder.': '이 페이지의 폴더에서 hero-upgrade-costs.json 파일을 선택하세요.',
    'Upgrade data could not be loaded. Reload the page or select its data file below.': '육성 데이터를 불러오지 못했습니다. 페이지를 새로고침하거나 아래에서 데이터 파일을 선택하세요.'
  };
  const polish = {
    'Check {field}. Enter a whole number from {min} to {max}.': 'Sprawdź pole „{field}”. Wpisz liczbę całkowitą od {min} do {max}.',
    'Choose a target at or above the current value.': 'Wybierz cel równy obecnej wartości lub wyższy.',
    'Level': 'Poziom',
    'EXP to target': 'PD do celu',
    'EXP in your potions': 'PD w posiadanych miksturach',
    'EXP still needed': 'Brakujące PD',
    'Big potions to buy': 'Duże mikstury do kupienia',
    'Estimated purchase gold': 'Szacowany koszt w złocie',
    'Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.': 'Szacunek przy cenie {gold} złota za dużą miksturę PD ({xp} PD). Liczbę mikstur zaokrąglono w górę. Zapasy sklepu zależą od poziomu drużyny.',
    'Skill level': 'Poziom umiejętności',
    'Gold required': 'Potrzebne złoto',
    'Skill points needed': 'Potrzebne punkty umiejętności',
    'Maximum skill level': 'Maksymalny poziom umiejętności',
    'Each upgrade uses one skill point. The first level is granted when the skill unlocks.': 'Każde ulepszenie kosztuje jeden punkt umiejętności. Pierwszy poziom otrzymujesz przy odblokowaniu umiejętności.',
    '{start} → {end} stars': 'Gwiazdki: {start} → {end}',
    'Evolution gold': 'Złoto na ewolucję',
    'Soul Stones required': 'Potrzebne kamienie duszy',
    'Soul Stones on hand': 'Posiadane kamienie duszy',
    'Still to collect': 'Pozostało do zebrania',
    'Use Soul Stones for the same hero. These are standard evolution costs before boosters.': 'Użyj kamieni duszy tego samego bohatera. To standardowe koszty ewolucji bez wzmacniaczy.',
    'Skin level': 'Poziom skórki',
    'Skin Stones required': 'Potrzebne kamienie skórek',
    'Matching stones on hand': 'Posiadane kamienie odpowiedniego rodzaju',
    'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.': 'Liczą się tylko kamienie skórek wydane na poziomy. Skórkę czempiona zdobądź osobno.',
    'Use Skin Stones that match the hero’s primary stat.': 'Użyj kamieni skórek pasujących do głównej cechy bohatera.',
    'Class Rune': 'Runa klasowa',
    'Rune Spheres required': 'Potrzebne sfery runiczne',
    'Milestones to complete': 'Etapy do ukończenia',
    'Required level of all five glyphs at target': 'Wymagany poziom wszystkich pięciu glifów na docelowym etapie',
    'Each milestone applies once per hero. The first requires all five glyphs at level 40.': 'Każdy etap zaliczasz raz na bohatera. Pierwszy wymaga wszystkich pięciu glifów na poziomie 40.',
    'Glyph level': 'Poziom glifu',
    'Rune Stones required': 'Potrzebne kamienie runiczne',
    'Stones per glyph': 'Kamienie na jeden glif',
    'Glyphs to upgrade': 'Glify do ulepszenia',
    'Class Rune milestones required at target': 'Etapy runy klasowej wymagane do osiągnięcia celu',
    'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.': 'Powyżej poziomu 40 każde podniesienie limitu o pięć poziomów wymaga ulepszenia runy klasowej. Wybierz „Etapy runy klasowej”, aby obliczyć koszt w sferach runicznych.',
    'Artifact stars': 'Gwiazdki artefaktu',
    'Chaos Cores required': 'Potrzebne rdzenie chaosu',
    'Artifact fragments required': 'Potrzebne fragmenty artefaktu',
    'Use fragments for the specific artifact you are evolving.': 'Użyj fragmentów tego artefaktu, którego ewolucję planujesz.',
    'Artifact level': 'Poziom artefaktu',
    'Artifact {material} required': 'Potrzebny materiał artefaktu: {material}',
    '{color} {material}': '{material} · {color}',
    'Essence': 'Esencja',
    'Scrolls': 'Zwoje',
    'Metal': 'Metal',
    'White': 'Biały',
    'Green': 'Zielony',
    'Blue': 'Niebieski',
    'Purple': 'Fioletowy',
    'Orange': 'Pomarańczowy',
    'Collect the amount shown for each material color.': 'Zbierz wskazaną ilość materiału każdego koloru.',
    'Relic costs are unavailable. Reload the page to get the latest upgrade data.': 'Koszty relikwii są niedostępne. Odśwież stronę, aby pobrać aktualne dane.',
    'Level 1 (unlock)': 'Poziom 1 (odblokowanie)',
    'Relic level': 'Poziom relikwii',
    'Relic Shards required': 'Potrzebne odłamki relikwii',
    'Individual shards to unlock': 'Odłamki konkretnego bohatera do odblokowania',
    'Individual or universal shards for upgrades': 'Odłamki bohatera lub uniwersalne do ulepszeń',
    'Shard cost by level': 'Koszt w odłamkach według poziomu',
    'Gift level': 'Poziom daru',
    'Sparks of Power required': 'Potrzebne iskry mocy',
    'Sparks on hand': 'Posiadane iskry',
    'Sparks still needed': 'Brakujące iskry',
    'Upgrading titans earns Sparks of Power for your heroes.': 'Ulepszając tytanów, zdobywasz iskry mocy dla bohaterów.',
    'Total team EXP at target': 'Łączne PD drużyny na docelowym poziomie',
    'Estimated days to target': 'Szacowana liczba dni do celu',
    'Team level': 'Poziom drużyny',
    'Team EXP still needed': 'Brakujące PD drużyny',
    'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.': 'Misje kampanii i codzienne zadania dają PD drużyny. Wpisz średnią dzienną zdobycz, aby oszacować czas.',
    'Check your entries': 'Sprawdź wpisane dane',
    'This skill can reach level {max}.': 'Ta umiejętność może osiągnąć poziom {max}.',
    'Please select the hero-upgrade-costs.json file from this page’s folder.': 'Wybierz plik hero-upgrade-costs.json z folderu tej strony.',
    'Upgrade data could not be loaded. Reload the page or select its data file below.': 'Nie udało się wczytać danych o ulepszeniach. Odśwież stronę lub wybierz poniżej plik danych.'
  };
  const messages = { pt: portuguese, es: spanish, de: german, fr: french, ja: japanese, ru: russian, ko: korean, pl: polish }[language];

  function translate(message, values = {}) {
    const template = messages?.[message] ?? message;
    return template.replace(/\{(\w+)\}/g, (_, key) => values[key]);
  }

  const modeButtons = [...document.querySelectorAll('[data-mode]')];
  const imageFolder = '../images/events/shared/';
  let data;
  let mode = 'level';

  function integer(id) {
    const input = get(id);
    if (!input.validity.valid || !Number.isSafeInteger(input.valueAsNumber)) {
      const label = input.labels[0].textContent.trim();
      throw new Error(translate('Check {field}. Enter a whole number from {min} to {max}.', {
        field: language === 'de' ? label : label.toLowerCase(), min: input.min, max: input.max
      }));
    }
    return input.valueAsNumber;
  }

  function range(unit) {
    const start = integer('start-' + unit);
    const end = integer('end-' + unit);
    if (end < start) throw new Error(translate('Choose a target at or above the current value.'));
    return { start, end };
  }

  function remainingXp(xp, start, end, partialId) {
    get(partialId).max = xp[start + 1] === undefined ? 0 : xp[start + 1] - xp[start] - 1;
    return Math.max(0, xp[end] - xp[start] - integer(partialId));
  }

  function levelEstimate() {
    const { start, end } = range('level');
    const required = remainingXp(data.heroXpAtLevel, start, end, 'partial');
    const owned = Object.entries(data.potions).reduce((sum, [id, potion]) => sum + integer(id) * potion.xp, 0);
    const gap = Math.max(0, required - owned);
    const potion = data.potions.big;
    const buy = Math.ceil(gap / potion.xp);
    return {
      title: translate('Level') + ' ' + start + ' → ' + end,
      icon: 'huge-exp-potion', label: 'EXP to target', amount: required,
      rows: [['EXP in your potions', owned], ['EXP still needed', gap], ['Big potions to buy', buy], ['Estimated purchase gold', buy * potion.shopGold]],
      note: translate('Purchase estimate at {gold} gold per Big EXP Potion ({xp} EXP), rounded up to whole potions. Shop stock varies by team level.', {
        gold: format.format(potion.shopGold), xp: format.format(potion.xp)
      })
    };
  }

  function skillEstimate() {
    const prices = data.skillGoldToReachLevel[get('slot').value];
    const { start, end } = range('skill');
    const gold = upgradeCost(prices, start, end);
    return {
      title: translate('Skill level') + ' ' + start + ' → ' + end,
      icon: 'gold', label: 'Gold required', amount: gold,
      rows: [['Skill points needed', end - start], ['Maximum skill level', prices.length]],
      note: 'Each upgrade uses one skill point. The first level is granted when the skill unlocks.'
    };
  }

  function evolutionEstimate() {
    const { start, end } = range('stars');
    const owned = integer('stones');
    let gold = 0;
    let stones = 0;
    for (let star = start + 1; star <= end; star++) {
      gold += data.evolution[star].gold;
      stones += data.evolution[star].soulStones;
    }
    return {
      title: translate('{start} → {end} stars', { start, end }),
      icon: 'gold', label: 'Evolution gold', amount: gold,
      rows: [['Soul Stones required', stones], ['Soul Stones on hand', owned], ['Still to collect', Math.max(0, stones - owned)]],
      note: 'Use Soul Stones for the same hero. These are standard evolution costs before boosters.'
    };
  }

  // Index zero holds the cost of reaching level one.
  function upgradeCost(prices, start, end) {
    return prices.slice(start, end).reduce((sum, cost) => sum + cost, 0);
  }

  function skinsEstimate() {
    const type = get('skin-type').value;
    const { start, end } = range('skin');
    const amount = upgradeCost(data.skinStones[type], start, end);
    const owned = integer('skin-owned');
    return {
      title: translate('Skin level') + ' ' + start + ' → ' + end, icon: 'agility-skin-stone', label: 'Skin Stones required', amount,
      rows: [['Matching stones on hand', owned], ['Still to collect', Math.max(0, amount - owned)]],
      note: type === 'champion' ? 'Only Skin Stones spent on levels are counted. Obtain the Champion skin separately.' :
        'Use Skin Stones that match the hero’s primary stat.'
    };
  }

  function glyphsEstimate() {
    if (get('rune-type').value === 'class-rune') {
      const { start, end } = range('rune');
      return {
        title: translate('Class Rune') + ' ' + start + ' → ' + end, icon: 'rune-sphere', label: 'Rune Spheres required',
        amount: upgradeCost(data.classRuneSpheres, start, end),
        rows: [['Milestones to complete', end - start], ['Required level of all five glyphs at target', end ? 40 + 5 * (end - 1) : 0]],
        note: 'Each milestone applies once per hero. The first requires all five glyphs at level 40.'
      };
    }
    const { start, end } = range('glyph');
    const count = integer('glyph-count');
    const each = upgradeCost(data.glyphRuneStones, start, end);
    return {
      title: translate('Glyph level') + ' ' + start + ' → ' + end, icon: 'rune-stone', label: 'Rune Stones required', amount: each * count,
      rows: [['Stones per glyph', each], ['Glyphs to upgrade', count], ['Class Rune milestones required at target', Math.max(0, Math.ceil((end - 40) / 5))]],
      note: 'Above level 40, each five-level increase in the cap requires a Class Rune upgrade. Select Class Rune milestones to calculate its Rune Spheres.'
    };
  }

  const artifactSlots = {
    essence: ['Essence', 'artifact-essence-chest'],
    scrolls: ['Scrolls', 'artifact-scroll-chest'],
    metal: ['Metal', 'artifact-metal-chest']
  };

  function artifactsEstimate() {
    if (get('artifact-upgrade').value === 'artifact-evolution') {
      const { start, end } = range('artifact-star');
      return {
        title: translate('Artifact stars') + ' ' + start + ' → ' + end, icon: 'chaos-core', label: 'Chaos Cores required',
        amount: upgradeCost(data.artifactStars.cores, start, end),
        rows: [['Artifact fragments required', upgradeCost(data.artifactStars.fragments, start, end)]],
        note: 'Use fragments for the specific artifact you are evolving.'
      };
    }
    const { start, end } = range('artifact');
    const [name, icon] = artifactSlots[get('artifact-slot').value];
    const material = translate(name);
    const costs = data.artifactMaterials;
    const rows = data.artifactTiers.map((tier, i, tiers) => {
      const first = Math.max(start, tier.firstLevel - 1);
      const last = Math.min(end, (tiers[i + 1]?.firstLevel ?? costs.length + 1) - 1);
      const color = translate(tier.color[0].toUpperCase() + tier.color.slice(1));
      return [translate('{color} {material}', { color, material }), upgradeCost(costs, first, last)];
    });
    return {
      title: translate('Artifact level') + ' ' + start + ' → ' + end, icon, label: translate('Artifact {material} required', { material }),
      amount: upgradeCost(costs, start, end), rows, note: 'Collect the amount shown for each material color.'
    };
  }

  function relicsEstimate() {
    const { start, end } = range('relic');
    const prices = data.relicShards;
    if (!Array.isArray(prices) || prices.length !== 30 || !prices.every(price => Number.isSafeInteger(price) && price > 0)) {
      throw new Error(translate('Relic costs are unavailable. Reload the page to get the latest upgrade data.'));
    }
    const amount = upgradeCost(prices, start, end);
    const unlock = start === 0 && end > 0 ? prices[0] : 0;
    const breakdown = prices.slice(start, end).map((price, index) => {
      const level = start + index + 1;
      return [level === 1 ? 'Level 1 (unlock)' : translate('Level') + ' ' + level, price];
    });
    return {
      title: translate('Relic level') + ' ' + start + ' → ' + end, icon: 'relic-shard', label: 'Relic Shards required', amount,
      rows: [['Individual shards to unlock', unlock], ['Individual or universal shards for upgrades', amount - unlock]],
      breakdown
    };
  }

  function giftEstimate() {
    const { start, end } = range('gift');
    const amount = upgradeCost(data.gift.sparks, start, end);
    const owned = integer('gift-owned');
    return {
      title: translate('Gift level') + ' ' + start + ' → ' + end, icon: 'spark-of-power', label: 'Sparks of Power required', amount,
      rows: [['Gold required', upgradeCost(data.gift.gold, start, end)], ['Sparks on hand', owned], ['Sparks still needed', Math.max(0, amount - owned)]],
      note: 'Upgrading titans earns Sparks of Power for your heroes.'
    };
  }

  function teamEstimate() {
    const { start, end } = range('team');
    const xp = data.teamXpAtLevel;
    const amount = remainingXp(xp, start, end, 'team-partial');
    const daily = integer('team-daily');
    const rows = [['Total team EXP at target', xp[end]]];
    if (daily) rows.push(['Estimated days to target', Math.ceil(amount / daily)]);
    return {
      title: translate('Team level') + ' ' + start + ' → ' + end, icon: 'energy', label: 'Team EXP still needed', amount, rows,
      note: 'Campaign missions and daily quests award team EXP. Enter your daily average for a time estimate.'
    };
  }

  function node(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function renderRows(rows) {
    const list = node('dl', '');
    for (const [label, value] of rows) {
      const row = node('div', '');
      row.append(node('dt', translate(label)), node('dd', format.format(value)));
      list.append(row);
    }
    return list;
  }

  function render() {
    const output = get('result');
    const estimates = { level: levelEstimate, skills: skillEstimate, evolution: evolutionEstimate,
      skins: skinsEstimate, glyphs: glyphsEstimate, artifacts: artifactsEstimate, relics: relicsEstimate,
      gift: giftEstimate, team: teamEstimate };
    try {
      const estimate = estimates[mode]();
      get('result-title').textContent = estimate.title;
      const amount = node('div', '', 'amount');
      const icon = new Image(44, 44);
      icon.alt = '';
      icon.src = imageFolder + estimate.icon + '.webp';
      amount.append(icon, node('strong', format.format(estimate.amount)));
      const content = [node('p', translate(estimate.label), 'result-label'), amount, renderRows(estimate.rows)];
      if (estimate.note) content.push(node('p', translate(estimate.note), 'note'));
      if (estimate.breakdown?.length) {
        const details = node('details', '', 'cost-breakdown');
        details.open = output.querySelector('.cost-breakdown')?.open ?? false;
        details.append(node('summary', translate('Shard cost by level')), renderRows(estimate.breakdown));
        content.push(details);
      }
      output.replaceChildren(...content);
    } catch (error) {
      get('result-title').textContent = translate('Check your entries');
      output.replaceChildren(node('p', error.message, 'note'));
    }
  }

  function setSkillLimit() {
    const max = data.skillGoldToReachLevel[get('slot').value].length;
    for (const id of ['start-skill', 'end-skill']) {
      const input = get(id);
      input.max = max;
      if (input.valueAsNumber > max) input.value = max;
    }
    get('skill-limit').textContent = translate('This skill can reach level {max}.', { max });
  }

  function initialize(config) {
    if (!Number.isSafeInteger(config.heroXpAtLevel?.[120]) || !config.evolution?.[6] ||
        !config.skillGoldToReachLevel?.white || !config.potions?.big || !config.teamXpAtLevel?.[120] ||
        !config.skinStones?.winter || !config.gift?.sparks || !config.glyphRuneStones || !config.classRuneSpheres ||
        !config.artifactTiers || !config.artifactMaterials || !config.artifactStars?.cores) throw new Error('Invalid upgrade data');
    data = config;
    setSkillLimit();
    get('planner').disabled = false;
    get('load-status').hidden = true;
    get('local-data').hidden = true;
    render();
  }

  modeButtons.forEach(button => button.addEventListener('click', () => {
    mode = button.dataset.mode;
    for (const option of modeButtons) {
      const active = option === button;
      option.setAttribute('aria-pressed', String(active));
      get(option.dataset.mode).hidden = !active;
    }
    render();
  }));
  get('planner').addEventListener('input', event => {
    if (event.target.id === 'slot') setSkillLimit();
    if (event.target.id === 'rune-type' || event.target.id === 'artifact-upgrade') {
      for (const option of event.target.options) get(option.value).hidden = !option.selected;
    }
    render();
  });
  get('local-data').querySelector('input').addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    try { initialize(JSON.parse(await file.text())); }
    catch { get('load-status').textContent = translate('Please select the hero-upgrade-costs.json file from this page’s folder.'); }
  });
  async function load() {
    try {
      const response = await fetch('./hero-upgrade-costs.json');
      if (!response.ok) throw new Error();
      initialize(await response.json());
    } catch {
      get('load-status').textContent = translate('Upgrade data could not be loaded. Reload the page or select its data file below.');
      get('local-data').hidden = false;
    }
  }
  load();
})();
