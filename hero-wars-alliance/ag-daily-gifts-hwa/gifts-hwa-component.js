/* gifts-hwa-component.js
   Renders current gifts from window.HWA_GIFTS and the text-only HUB archive
   from window.HWA_HUB_ARCHIVE.
   Contains reward presets, multi-language UI, and rendering logic.
   Data format: see gifts-hwa-data.js header for templates.
*/
(function () {

  // ─── BASE PATH (auto-detect root vs subdirectory) ────────
  var BASE = (function () {
    var p = window.location.pathname;
    return p.indexOf('/ag-daily-gifts-hwa/') !== -1 ? '../..' : '.';
  })();

  var IMG = BASE + '/hero-wars-alliance/images/events/shared/';
  var ALEXANDREGAMES_LOGO = IMG + 'alexandregames-75px.webp';

  // ─── REWARD PRESETS ──────────────────────────────────────
  var PRESETS = {
    'large-skin-stone-chest': {
      img: 'large-skin-stone-chest.webp', alt: 'Large Skin Stone Chest',
      titles: { ru: "Большой сундук камней облика", ko: "대형 스킨 스톤 상자", pl: "Duża skrzynia kamieni skórek", en:'Large Skin Stone Chest', pt:'Ba\u00fa Grande de Pedras de Skin', de:'Gro\u00dfe Skin-Stein-Truhe', es:'Cofre Grande de Piedras de Apariencia', fr:"Grand Coffre de Pierres d'Apparence", ja:'\u30b9\u30ad\u30f3\u30b9\u30c8\u30fc\u30f3\u5927\u30c1\u30a7\u30b9\u30c8' }
    },
    energy: {
      img: 'energy.webp', alt: 'Energy',
      titles: { ru: "Энергия", ko: "에너지", pl: "Energia", en:'Energy', pt:'Energia', de:'Energie', es:'Energ\u00eda', fr:'\u00c9nergie', ja:'\u30a8\u30cd\u30eb\u30ae\u30fc' }
    },
    'adventure-coin': {
      img: 'adventure-coin.webp', alt: 'Adventure Coin',
      titles: { ru: "Монета приключения", ko: "모험 코인", pl: "Moneta przygody", en:'Adventure Coin', pt:'Moeda de Aventura', de:'Abenteuer\u00admünze', es:'Moneda de Aventura', fr:"Pi\u00e8ce d'Aventure", ja:'\u30a2\u30c9\u30d9\u30f3\u30c1\u30e3\u30fc\u30b3\u30a4\u30f3' }
    },
    'adventure-energy': {
      img: 'adventure-energy.webp', alt: 'Adventure Energy',
      titles: { ru: "Энергия приключения", ko: "모험 에너지", pl: "Energia przygody", en:'Adventure Energy', pt:'Energia de Aventura', de:'Abenteuerenergie', es:'Energ\u00eda de Aventura', fr:"\u00c9nergie d'Aventure", ja:'\u30a2\u30c9\u30d9\u30f3\u30c1\u30e3\u30fc\u30a8\u30cd\u30eb\u30ae\u30fc' }
    },
    'silver-casket': {
      img: 'silver-casket.webp', alt: 'Silver Casket',
      titles: { ru: "Серебряный ларец", ko: "은 상자", pl: "Srebrna szkatułka", en:'Silver Casket', pt:'Caix\u00e3o de Prata', de:'Silbertruhe', es:'Cofre de Plata', fr:"Coffret d'Argent", ja:'\u30b7\u30eb\u30d0\u30fc\u30ab\u30b9\u30b1\u30c3\u30c8' }
    },
    'realm-casket': {
      img: 'realm-casket.webp', alt: 'Realm Casket',
      titles: { ru: "Ларец королевства", ko: "왕국 상자", pl: "Szkatułka królestwa", en:'Realm Casket', pt:'Caix\u00e3o do Reino', de:'Reichtruhe', es:'Cofre del Reino', fr:'Coffret du Royaume', ja:'\u30ec\u30eb\u30e0\u30ab\u30b9\u30b1\u30c3\u30c8' }
    },
    'artifact-chest-key': {
      img: 'artifact-chest-key.webp', alt: 'Artifact Chest Key',
      titles: { ru: "Ключ от сундука артефактов", ko: "아티팩트 상자 열쇠", pl: "Klucz do skrzyni artefaktów", en:'Artifact Chest Key', pt:'Chave do Ba\u00fa de Artefato', de:'Artefakttruhen-Schl\u00fcssel', es:'Llave del Cofre de Artefacto', fr:"Cl\u00e9 du Coffre d'Artefact", ja:'\u30a2\u30fc\u30c6\u30a3\u30d5\u30a1\u30af\u30c8\u30c1\u30a7\u30b9\u30c8\u30ad\u30fc' }
    },
    'rune-stone': {
      img: 'rune-stone.webp', alt: 'Rune Stone',
      titles: { ru: "Рунный камень", ko: "룬석", pl: "Kamień runiczny", en:'Rune Stone', pt:'Pedra R\u00fanica', de:'Runenstein', es:'Piedra R\u00fanica', fr:'Pierre Runique', ja:'\u30eb\u30fc\u30f3\u30b9\u30c8\u30fc\u30f3' }
    },
    'random-resources-chest-1k': {
      img: 'random-resources-chest-100k.webp', alt: '1k Random Resources Chest',
      titles: { ru: "Сундук случайных ресурсов (1000)", ko: "무작위 자원 상자 1천", pl: "Skrzynia losowych zasobów (1000)", en:'1k Random Resources Chest', pt:'Ba\u00fa de Recursos Aleat\u00f3rios 1k', de:'1k Zuf\u00e4llige Ressourcen-Truhe', es:'Cofre de Recursos Aleatorios 1k', fr:'Coffre de Ressources Al\u00e9atoires 1k', ja:'1k\u30e9\u30f3\u30c0\u30e0\u30ea\u30bd\u30fc\u30b9\u30c1\u30a7\u30b9\u30c8' }
    },
    '1h-general-speedup': {
      img: '1h-general-speedup.webp', alt: '1h General Speedup',
      titles: { ru: "Универсальное ускорение (1 ч)", ko: "일반 가속 1시간", pl: "Uniwersalne przyspieszenie (1 godz.)", en:'1h General Speedup', pt:'Acelera\u00e7\u00e3o Geral de 1h', de:'1h Allgemeine Beschleunigung', es:'Aceleraci\u00f3n General de 1h', fr:'Acc\u00e9l\u00e9ration G\u00e9n\u00e9rale de 1h', ja:'1\u6642\u9593\u6c4e\u7528\u52a0\u901f' }
    },
    'world-energy': {
      img: 'world-energy.webp', alt: 'World Energy',
      titles: { ru: "Энергия мира", ko: "월드 에너지", pl: "Energia świata", en:'World Energy', pt:'Energia Mundial', de:'Weltenergie', es:'Energ\u00eda Mundial', fr:'\u00c9nergie du Monde', ja:'\u30ef\u30fc\u30eb\u30c9\u30a8\u30cd\u30eb\u30ae\u30fc' }
    },
    'strength-skin-stone': {
      img: 'strength-skin-stone.webp', alt: 'Strength Skin Stone',
      titles: { ru: "Камень облика силы", ko: "힘 스킨 스톤", pl: "Kamień skórki siły", en:'Strength Skin Stone', pt:'Pedra de Skin de For\u00e7a', de:'St\u00e4rke-Skin-Stein', es:'Piedra de Apariencia de Fuerza', fr:"Pierre d'Apparence de Force", ja:'\u30b9\u30c8\u30ec\u30f3\u30b0\u30b9\u30b9\u30ad\u30f3\u30b9\u30c8\u30fc\u30f3' }
    },
    'intelligence-skin-stone': {
      img: 'intelligence-skin-stones.webp', alt: 'Intelligence Skin Stone',
      titles: { ru: "Камень облика интеллекта", ko: "지능 스킨 스톤", pl: "Kamień skórki inteligencji", en:'Intelligence Skin Stone', pt:'Pedra de Skin de Intelig\u00eancia', de:'Intelligenz-Skin-Stein', es:'Piedra de Apariencia de Inteligencia', fr:"Pierre d'Apparence d'Intelligence", ja:'\u30a4\u30f3\u30c6\u30ea\u30b8\u30a7\u30f3\u30b9\u30b9\u30ad\u30f3\u30b9\u30c8\u30fc\u30f3' }
    },
    'agility-skin-stone': {
      img: 'agility-skin-stone.webp', alt: 'Agility Skin Stone',
      titles: { ru: "Камень облика ловкости", ko: "민첩 스킨 스톤", pl: "Kamień skórki zręczności", en:'Agility Skin Stone', pt:'Pedra de Skin de Agilidade', de:'Agilit\u00e4t-Skin-Stein', es:'Piedra de Apariencia de Agilidad', fr:"Pierre d'Apparence d'Agilit\u00e9", ja:'\u30a2\u30b8\u30ea\u30c6\u30a3\u30b9\u30ad\u30f3\u30b9\u30c8\u30fc\u30f3' }
    },
    'seers-orb': {
      img: 'seers-orb.webp', alt: "Seer's Orb",
      titles: { ru: "Сфера провидца", ko: "예언자의 구슬", pl: "Kula wieszcza", en:"Seer's Orb", pt:'Orbe do Vidente', de:'Seher-Kugel', es:'Orbe del Vidente', fr:'Orbe du Voyant', ja:'\u5360\u3044\u5e2b\u306e\u30aa\u30fc\u30d6' }
    },
    'boxys-gift': {
      img: 'boxys-gift.webp', alt: "Boxy's Gift",
      titles: { ru: "Подарок Бокси", ko: "복시의 선물", pl: "Prezent od Boxy", en:"Boxy's Gift", pt:'Presente do Boxy', de:'Boxys Geschenk', es:'Regalo de Boxy', fr:'Cadeau de Boxy', ja:'\u30dc\u30af\u30b7\u30fc\u306e\u30ae\u30d5\u30c8' }
    },
    'realm-gift': {
      img: 'realm-gift.webp', alt: 'Realm Gift',
      titles: { ru: "Подарок королевства", ko: "왕국 선물", pl: "Prezent królestwa", en:'Realm Gift', pt:'Presente do Reino', de:'Reich-Geschenk', es:'Regalo del Reino', fr:'Cadeau du Royaume', ja:'\u30ec\u30eb\u30e0\u30ae\u30d5\u30c8' }
    },
    'summoning-sphere': {
      img: 'summoning-sphere.webp', alt: 'Summoning Sphere',
      titles: { ru: "Сфера призыва", ko: "소환 구체", pl: "Sfera przywołania", en:'Summoning Sphere', pt:'Esfera de Invoca\u00e7\u00e3o', de:'Beschw\u00f6rungssph\u00e4re', es:'Esfera de Invocaci\u00f3n', fr:"Sph\u00e8re d\u2019Invocation", ja:'\u53ec\u559a\u306e\u7403' }
    },
    gold: {
      img: 'gold.webp', alt: 'Gold',
      titles: { ru: "Золото", ko: "골드", pl: "Złoto", en:'Gold', pt:'Ouro', de:'Gold', es:'Oro', fr:'Or', ja:'\u30b4\u30fc\u30eb\u30c9' }
    },
    'coin-of-luck': {
      img: 'coin-of-luck.webp', alt: 'Coin of Luck',
      titles: { ru: "Монета удачи", ko: "행운의 코인", pl: "Moneta szczęścia", en:'Coin of Luck', pt:'Moeda da Sorte', de:'Glücksmünze', es:'Moneda de la Suerte', fr:'Pièce de Chance', ja:'運のコイン' }
    }
  };

  // ─── PAGE TITLE ──────────────────────────────────────────
  var PAGE_TITLE = {
    ru: "Ежедневные подарки в Hero Wars Alliance 2026 – Алешандре Геймс", ko: "Hero Wars Alliance 일일 무료 선물 2026 – 알렉산드리 게임즈", pl: "Darmowe codzienne prezenty w Hero Wars Alliance 2026 – Alexandre Games",
    en: 'Daily Gifts for Hero Wars Alliance 2026 - Alexandre Games',
    pt: 'Presentes Di\u00e1rios para Hero Wars Alliance 2026 - Alexandre Games',
    de: 'T\u00e4gliche Geschenke f\u00fcr Hero Wars Alliance 2026 - Alexandre Games',
    es: 'Regalos Diarios para Hero Wars Alliance 2026 - Alexandre Games',
    fr: 'Cadeaux Quotidiens pour Hero Wars Alliance 2026 - Alexandre Games',
    ja: '\u30d2\u30fc\u30ed\u30fc\u30a6\u30a9\u30fc\u30ba\u30fb\u30a2\u30e9\u30a4\u30a2\u30f3\u30b9 2026 \u30c7\u30a4\u30ea\u30fc\u30ae\u30d5\u30c8 - Alexandre Games'
  };

  var GAME_NAME = {
    ru: "Hero Wars Alliance", ko: "Hero Wars Alliance", pl: "Hero Wars Alliance",
    en: 'Hero Wars Alliance',
    pt: 'Hero Wars Alliance',
    de: 'Hero Wars Alliance',
    es: 'Hero Wars Alliance',
    fr: 'Hero Wars Alliance',
    ja: '\u30d2\u30fc\u30ed\u30fc\u30a6\u30a9\u30fc\u30ba\u30fb\u30a2\u30e9\u30a4\u30a2\u30f3\u30b9'
  };

  // ─── UI TRANSLATIONS ────────────────────────────────────
  var UI = {
    ru: {
      date: "Дата",
      gift: "Подарок",
      copyCode: "Скопировать код",
      copyDialogTitle: "Код скопирован!",
      copyDialogPrompt: "Открыть магазин Hub, чтобы вставить код?",
      openHubStore: "Открыть магазин Hub",
      closeCopyDialog: "Закрыть",
      codeCopied: "Код скопирован! Вставьте его в магазине Hub.",
      copyFailed: "Не удалось скопировать. Выделите код и скопируйте вручную.",
      hubCode: "Подарочный код Hub:",
      specialMission: "Особая миссия",
      specialTaskMission: "Миссия особого задания",
      dailyMission: "Ежедневная миссия",
      hubCaption: "Подарки Hero Wars Alliance Hub",
      specialCaption: "Особые подарки",
      dailyCaption: "Ежедневные подарки",
      archiveCaption: "Архив истёкших кодов Hero Wars Alliance Hub",
      archiveCode: "Код Hub",
      archiveExpiry: "Срок действия",
      archiveGifts: "Подарки",
      archiveUndefined: "Не указан / 24 ч",
      archiveToggle: "Показать или скрыть истёкшие коды",
      expired: "(срок истёк)",
      hubHow: "Как активировать код в HWA Hub",
      hubStep1: "Перейдите по ссылке:",
      hubStep2: "Откройте раздел <strong>Бонусы</strong>",
      hubStep3: "Введите промокод и заберите награды",
      hubExpiry24h: "Срок получения неизвестен или составляет 24 ч.",
      hubExpiryUntil: "Подарок доступен до {date}.",
      noteUntil: "Награда доступна до {date}.",
      noteUntilLevel: "Награда доступна до {date}.\nДля игроков уровня {level} и выше.",
      noteDaily: "Для игроков уровня {level} и выше. Подарок доступен 24 часа с момента официальной публикации!"
    },
    ko: {
      date: "날짜",
      gift: "선물",
      copyCode: "코드 복사",
      copyDialogTitle: "코드를 복사했습니다!",
      copyDialogPrompt: "코드를 붙여넣을 허브 상점을 열까요?",
      openHubStore: "허브 상점 열기",
      closeCopyDialog: "닫기",
      codeCopied: "코드를 복사했습니다. 허브 상점에 붙여넣으세요.",
      copyFailed: "복사에 실패했습니다. 코드를 직접 선택해 복사하세요.",
      hubCode: "허브 특별 선물 코드:",
      specialMission: "특별 임무",
      specialTaskMission: "특별 과제 임무",
      dailyMission: "일일 임무",
      hubCaption: "Hero Wars Alliance 허브 선물",
      specialCaption: "특별 선물",
      dailyCaption: "일일 선물",
      archiveCaption: "Hero Wars Alliance 허브 만료 코드 목록",
      archiveCode: "허브 코드",
      archiveExpiry: "만료일",
      archiveGifts: "선물",
      archiveUndefined: "미정 / 24시간",
      archiveToggle: "만료 코드 목록 펼치기 또는 접기",
      expired: "(만료됨)",
      hubHow: "HWA 허브 코드 사용법",
      hubStep1: "링크를 여세요:",
      hubStep2: "<strong>보너스</strong> 메뉴로 이동하세요",
      hubStep3: "코드를 입력하고 보상을 받으세요",
      hubExpiry24h: "수령 기한 미정 또는 24시간입니다.",
      hubExpiryUntil: "선물 수령 기한: {date}.",
      noteUntil: "보상 수령 기한: {date}.",
      noteUntilLevel: "보상 수령 기한: {date}.\n레벨 {level} 이상부터 받을 수 있습니다.",
      noteDaily: "레벨 {level} 이상부터 공식 공지 후 24시간 동안 받을 수 있습니다!"
    },
    pl: {
      date: "Data",
      gift: "Prezent",
      copyCode: "Kopiuj kod",
      copyDialogTitle: "Kod skopiowany!",
      copyDialogPrompt: "Otworzyć sklep Hub, aby wkleić kod?",
      openHubStore: "Otwórz sklep Hub",
      closeCopyDialog: "Zamknij",
      codeCopied: "Kod skopiowany! Wklej go w sklepie Hub.",
      copyFailed: "Nie udało się skopiować. Zaznacz i skopiuj kod ręcznie.",
      hubCode: "Kod specjalny Hub:",
      specialMission: "Misja specjalna",
      specialTaskMission: "Misja zadania specjalnego",
      dailyMission: "Misja dnia",
      hubCaption: "Prezenty w Hero Wars Alliance Hub",
      specialCaption: "Prezenty specjalne",
      dailyCaption: "Codzienne prezenty",
      archiveCaption: "Wygasłe kody Hero Wars Alliance Hub",
      archiveCode: "Kod Hub",
      archiveExpiry: "Data ważności",
      archiveGifts: "Prezenty",
      archiveUndefined: "Nie podano / 24 godz.",
      archiveToggle: "Pokaż lub ukryj wygasłe kody",
      expired: "(wygasł)",
      hubHow: "Jak użyć kodu w HWA Hub",
      hubStep1: "Otwórz link:",
      hubStep2: "Przejdź do sekcji <strong>Bonusy</strong>",
      hubStep3: "Wpisz kod i odbierz nagrody",
      hubExpiry24h: "Termin nieznany lub 24 godziny.",
      hubExpiryUntil: "Prezent dostępny do {date}.",
      noteUntil: "Nagroda dostępna do {date}.",
      noteUntilLevel: "Nagroda dostępna do {date}.\nOd poziomu {level}.",
      noteDaily: "Od poziomu {level}. Prezent jest dostępny przez 24 godziny od oficjalnej publikacji!"
    },
    en: {
      date: 'Date', gift: 'Gift',
      copyCode: 'Copy code',
      copyDialogTitle: "Code copied!",
      copyDialogPrompt: "Open the HUB store to paste your code?",
      openHubStore: "Open HUB store",
      closeCopyDialog: "Close",
      codeCopied: 'Code copied! Paste it in the HUB store.',
      copyFailed: 'Could not copy. Select and copy the code manually.',
      hubCode: 'Special HUB Gifts Code:',
      specialMission: 'Special Mission',
      specialTaskMission: 'Special Task Mission',
      dailyMission: 'Daily Mission',
      hubCaption: 'Table: Redeem your Hero Wars Alliance HUB Gifts',
      specialCaption: 'Table: Redeem your Special Gifts',
      dailyCaption: 'Table: Redeem your Daily Gifts',
      archiveCaption: 'List of all expired Hero Wars Alliance HUB gift codes',
      archiveCode: 'HUB code', archiveExpiry: 'Expiration date',
      archiveGifts: 'Gifts', archiveUndefined: 'Not defined / 24h',
      archiveToggle: 'Open/close expired codes table',
      expired: '(expired)',
      hubHow: 'How to Redeem the Code in the HWA Hub',
      hubStep1: 'Click the link:',
      hubStep2: 'Go to the <strong>Bonuses</strong> section',
      hubStep3: 'Enter the promo code and redeem your rewards',
      hubExpiry24h: 'The gift is available until (not defined or 24hs)',
      hubExpiryUntil: 'The gift is available until {date}.',
      noteUntil: 'Note: The reward works until {date}.',
      noteUntilLevel: 'Note: The reward works until {date}.\nAvailable for all {level}+ level players!',
      noteDaily: 'Note: Available to all Level {level}+ players. The gift is only active for 24 hours since the official publication!'
    },
    pt: {
      date: 'Data', gift: 'Presente',
      copyCode: 'Copiar c\u00f3digo',
      copyDialogTitle: "C\u00f3digo copiado!",
      copyDialogPrompt: "Abrir a loja HUB para colar seu c\u00f3digo?",
      openHubStore: "Abrir loja HUB",
      closeCopyDialog: "Fechar",
      codeCopied: 'C\u00f3digo copiado! Cole na loja HUB.',
      copyFailed: 'N\u00e3o foi poss\u00edvel copiar. Selecione e copie o c\u00f3digo manualmente.',
      hubCode: 'C\u00f3digo Especial HUB:',
      specialMission: 'Miss\u00e3o Especial',
      specialTaskMission: 'Miss\u00e3o Especial',
      dailyMission: 'Miss\u00e3o Di\u00e1ria',
      hubCaption: 'Tabela: Resgate seus Presentes do HUB Hero Wars Alliance',
      specialCaption: 'Tabela: Resgate seus Presentes Especiais',
      dailyCaption: 'Tabela: Resgate seus Presentes Di\u00e1rios',
      archiveCaption: 'Lista de todos os c\u00f3digos HUB expirados',
      archiveCode: 'C\u00f3digo HUB', archiveExpiry: 'Data de validade',
      archiveGifts: 'Presentes', archiveUndefined: 'N\u00e3o definida / 24h',
      archiveToggle: 'Abrir/fechar tabela de c\u00f3digos expirados',
      expired: '(expirado)',
      hubHow: 'Como Resgatar o C\u00f3digo no HUB HWA',
      hubStep1: 'Clique no link:',
      hubStep2: 'V\u00e1 para a se\u00e7\u00e3o <strong>B\u00f4nus</strong>',
      hubStep3: 'Insira o c\u00f3digo promocional e resgate suas recompensas',
      hubExpiry24h: 'O presente est\u00e1 dispon\u00edvel por 24 horas',
      hubExpiryUntil: 'O presente est\u00e1 dispon\u00edvel at\u00e9 {date}.',
      noteUntil: 'Nota: A recompensa funciona at\u00e9 {date}.',
      noteUntilLevel: 'Nota: A recompensa funciona at\u00e9 {date}.\nDispon\u00edvel para todos os jogadores n\u00edvel {level}+!',
      noteDaily: 'Nota: Dispon\u00edvel para todos os jogadores n\u00edvel {level}+. O presente fica ativo apenas por 24 horas desde a publica\u00e7\u00e3o oficial!'
    },
    de: {
      date: 'Datum', gift: 'Geschenk',
      copyCode: 'Code kopieren',
      copyDialogTitle: "Code kopiert!",
      copyDialogPrompt: "HUB-Shop \u00f6ffnen, um deinen Code einzuf\u00fcgen?",
      openHubStore: "HUB-Shop \u00f6ffnen",
      closeCopyDialog: "Schlie\u00dfen",
      codeCopied: 'Code kopiert! Im HUB-Shop einf\u00fcgen.',
      copyFailed: 'Kopieren fehlgeschlagen. Bitte den Code markieren und manuell kopieren.',
      hubCode: 'Spezieller HUB-Geschenkcode:',
      specialMission: 'Spezielle Mission',
      specialTaskMission: 'Spezielle Aufgaben-Mission',
      dailyMission: 'T\u00e4gliche Mission',
      hubCaption: 'Tabelle: HUB-Geschenke f\u00fcr Hero Wars Alliance einl\u00f6sen',
      specialCaption: 'Tabelle: Spezielle Geschenke einl\u00f6sen',
      dailyCaption: 'Tabelle: T\u00e4gliche Geschenke einl\u00f6sen',
      archiveCaption: 'Liste aller abgelaufenen Hero Wars Alliance HUB-Geschenkcodes',
      archiveCode: 'HUB-Code', archiveExpiry: 'Ablaufdatum',
      archiveGifts: 'Geschenke', archiveUndefined: 'Nicht definiert / 24 Std.',
      archiveToggle: 'Tabelle mit abgelaufenen Codes \u00f6ffnen/schlie\u00dfen',
      expired: '(abgelaufen)',
      hubHow: 'So l\u00f6sen Sie den Code im HWA Hub ein',
      hubStep1: 'Klicken Sie auf den Link:',
      hubStep2: 'Gehen Sie zum Abschnitt <strong>Boni</strong>',
      hubStep3: 'Geben Sie den Aktionscode ein und l\u00f6sen Sie Ihre Belohnungen ein',
      hubExpiry24h: 'Das Geschenk ist f\u00fcr 24 Stunden verf\u00fcgbar',
      hubExpiryUntil: 'Das Geschenk ist verf\u00fcgbar bis {date}.',
      noteUntil: 'Hinweis: Die Belohnung gilt bis {date}.',
      noteUntilLevel: 'Hinweis: Die Belohnung gilt bis {date}.\nVerf\u00fcgbar f\u00fcr alle Spieler ab Stufe {level}!',
      noteDaily: 'Hinweis: Verf\u00fcgbar f\u00fcr alle Spieler ab Stufe {level}. Das Geschenk ist nur 24 Stunden nach der offiziellen Ver\u00f6ffentlichung aktiv!'
    },
    es: {
      date: 'Fecha', gift: 'Regalo',
      copyCode: 'Copiar c\u00f3digo',
      copyDialogTitle: "\u00a1C\u00f3digo copiado!",
      copyDialogPrompt: "\u00bfAbrir la tienda HUB para pegar tu c\u00f3digo?",
      openHubStore: "Abrir tienda HUB",
      closeCopyDialog: "Cerrar",
      codeCopied: '\u00a1C\u00f3digo copiado! P\u00e9galo en la tienda HUB.',
      copyFailed: 'No se pudo copiar. Selecciona y copia el c\u00f3digo manualmente.',
      hubCode: 'C\u00f3digo Especial HUB:',
      specialMission: 'Misi\u00f3n Especial',
      specialTaskMission: 'Misi\u00f3n de Tarea Especial',
      dailyMission: 'Misi\u00f3n Diaria',
      hubCaption: 'Tabla: Canjea tus Regalos del HUB de Hero Wars Alliance',
      specialCaption: 'Tabla: Canjea tus Regalos Especiales',
      dailyCaption: 'Tabla: Canjea tus Regalos Diarios',
      archiveCaption: 'Lista de todos los c\u00f3digos de regalo HUB caducados',
      archiveCode: 'C\u00f3digo HUB', archiveExpiry: 'Fecha de caducidad',
      archiveGifts: 'Regalos', archiveUndefined: 'No definida / 24 h',
      archiveToggle: 'Abrir/cerrar tabla de c\u00f3digos caducados',
      expired: '(expirado)',
      hubHow: 'C\u00f3mo Canjear el C\u00f3digo en el HUB HWA',
      hubStep1: 'Haz clic en el enlace:',
      hubStep2: 'Ve a la secci\u00f3n <strong>Bonos</strong>',
      hubStep3: 'Ingresa el c\u00f3digo promocional y canjea tus recompensas',
      hubExpiry24h: 'El regalo est\u00e1 disponible por 24 horas',
      hubExpiryUntil: 'El regalo est\u00e1 disponible hasta {date}.',
      noteUntil: 'Nota: La recompensa funciona hasta {date}.',
      noteUntilLevel: 'Nota: La recompensa funciona hasta {date}.\n\u00a1Disponible para todos los jugadores de nivel {level}+!',
      noteDaily: 'Nota: Disponible para todos los jugadores de nivel {level}+. El regalo solo est\u00e1 activo por 24 horas desde la publicaci\u00f3n oficial!'
    },
    fr: {
      date: 'Date', gift: 'Cadeau',
      copyCode: 'Copier le code',
      copyDialogTitle: "Code copi\u00e9 !",
      copyDialogPrompt: "Ouvrir la boutique HUB pour coller votre code ?",
      openHubStore: "Ouvrir la boutique HUB",
      closeCopyDialog: "Fermer",
      codeCopied: 'Code copi\u00e9 ! Collez-le dans la boutique HUB.',
      copyFailed: 'Copie impossible. S\u00e9lectionnez et copiez le code manuellement.',
      hubCode: 'Code Sp\u00e9cial HUB :',
      specialMission: 'Mission Sp\u00e9ciale',
      specialTaskMission: 'Mission de T\u00e2che Sp\u00e9ciale',
      dailyMission: 'Mission Quotidienne',
      hubCaption: 'Tableau : \u00c9changez vos Cadeaux du HUB Hero Wars Alliance',
      specialCaption: 'Tableau : \u00c9changez vos Cadeaux Sp\u00e9ciaux',
      dailyCaption: 'Tableau : \u00c9changez vos Cadeaux Quotidiens',
      archiveCaption: 'Liste de tous les codes cadeaux HUB expir\u00e9s',
      archiveCode: 'Code HUB', archiveExpiry: "Date d'expiration",
      archiveGifts: 'Cadeaux', archiveUndefined: 'Non d\u00e9finie / 24 h',
      archiveToggle: 'Ouvrir/fermer le tableau des codes expir\u00e9s',
      expired: '(expir\u00e9)',
      hubHow: 'Comment \u00c9changer le Code dans le HUB HWA',
      hubStep1: 'Cliquez sur le lien :',
      hubStep2: 'Allez dans la section <strong>Bonus</strong>',
      hubStep3: 'Entrez le code promotionnel et r\u00e9cup\u00e9rez vos r\u00e9compenses',
      hubExpiry24h: 'Le cadeau est disponible pendant 24 heures',
      hubExpiryUntil: "Le cadeau est disponible jusqu'au {date}.",
      noteUntil: "Note : La r\u00e9compense est valable jusqu'au {date}.",
      noteUntilLevel: "Note : La r\u00e9compense est valable jusqu'au {date}.\nDisponible pour tous les joueurs de niveau {level}+ !",
      noteDaily: 'Note : Disponible pour tous les joueurs de niveau {level}+. Le cadeau est actif seulement 24 heures apr\u00e8s la publication officielle !'
    },
    ja: {
      date: '\u65e5\u4ed8', gift: '\u30ae\u30d5\u30c8',
      copyCode: '\u30b3\u30fc\u30c9\u3092\u30b3\u30d4\u30fc',
      copyDialogTitle: "\u30b3\u30fc\u30c9\u3092\u30b3\u30d4\u30fc\u3057\u307e\u3057\u305f\uff01",
      copyDialogPrompt: "\u30b3\u30fc\u30c9\u3092\u8cbc\u308a\u4ed8\u3051\u308b\u305f\u3081\u306bHUB\u30b9\u30c8\u30a2\u3092\u958b\u304d\u307e\u3059\u304b\uff1f",
      openHubStore: "HUB\u30b9\u30c8\u30a2\u3092\u958b\u304f",
      closeCopyDialog: "\u9589\u3058\u308b",
      codeCopied: '\u30b3\u30fc\u30c9\u3092\u30b3\u30d4\u30fc\u3057\u307e\u3057\u305f\uff01HUB\u30b9\u30c8\u30a2\u306b\u8cbc\u308a\u4ed8\u3051\u3066\u304f\u3060\u3055\u3044\u3002',
      copyFailed: '\u30b3\u30d4\u30fc\u3067\u304d\u307e\u305b\u3093\u3067\u3057\u305f\u3002\u30b3\u30fc\u30c9\u3092\u9078\u629e\u3057\u3066\u624b\u52d5\u3067\u30b3\u30d4\u30fc\u3057\u3066\u304f\u3060\u3055\u3044\u3002',
      hubCode: '\u7279\u5225HUB\u30ae\u30d5\u30c8\u30b3\u30fc\u30c9\uff1a',
      specialMission: '\u30b9\u30da\u30b7\u30e3\u30eb\u30df\u30c3\u30b7\u30e7\u30f3',
      specialTaskMission: '\u30b9\u30da\u30b7\u30e3\u30eb\u30bf\u30b9\u30af\u30df\u30c3\u30b7\u30e7\u30f3',
      dailyMission: '\u30c7\u30a4\u30ea\u30fc\u30df\u30c3\u30b7\u30e7\u30f3',
      hubCaption: '\u30d2\u30fc\u30ed\u30fc\u30a6\u30a9\u30fc\u30ba\u30fb\u30a2\u30e9\u30a4\u30a2\u30f3\u30b9 HUB\u30ae\u30d5\u30c8\u3092\u53d7\u3051\u53d6\u308b',
      specialCaption: '\u30b9\u30da\u30b7\u30e3\u30eb\u30ae\u30d5\u30c8\u3092\u53d7\u3051\u53d6\u308b',
      dailyCaption: '\u30c7\u30a4\u30ea\u30fc\u30ae\u30d5\u30c8\u3092\u53d7\u3051\u53d6\u308b',
      archiveCaption: '\u671f\u9650\u5207\u308c\u306eHUB\u30ae\u30d5\u30c8\u30b3\u30fc\u30c9\u4e00\u89a7',
      archiveCode: 'HUB\u30b3\u30fc\u30c9', archiveExpiry: '\u6709\u52b9\u671f\u9650',
      archiveGifts: '\u30ae\u30d5\u30c8', archiveUndefined: '\u672a\u5b9a\u7fa9 / 24\u6642\u9593',
      archiveToggle: '\u671f\u9650\u5207\u308c\u30b3\u30fc\u30c9\u8868\u3092\u958b\u304f/\u9589\u3058\u308b',
      expired: '\uff08\u671f\u9650\u5207\u308c\uff09',
      hubHow: 'HWA Hub\u3067\u30b3\u30fc\u30c9\u3092\u5f15\u304d\u63db\u3048\u308b\u65b9\u6cd5',
      hubStep1: '\u30ea\u30f3\u30af\u3092\u30af\u30ea\u30c3\u30af\uff1a',
      hubStep2: '<strong>\u30dc\u30fc\u30ca\u30b9</strong>\u30bb\u30af\u30b7\u30e7\u30f3\u306b\u79fb\u52d5',
      hubStep3: '\u30d7\u30ed\u30e2\u30b3\u30fc\u30c9\u3092\u5165\u529b\u3057\u3066\u5831\u916c\u3092\u53d7\u3051\u53d6\u308b',
      hubExpiry24h: '\u30ae\u30d5\u30c8\u306f24\u6642\u9593\u5229\u7528\u53ef\u80fd\u3067\u3059',
      hubExpiryUntil: '\u30ae\u30d5\u30c8\u306f{date}\u307e\u3067\u5229\u7528\u53ef\u80fd\u3067\u3059\u3002',
      noteUntil: '\u6ce8\u610f\uff1a\u5831\u916c\u306f{date}\u307e\u3067\u6709\u52b9\u3067\u3059\u3002',
      noteUntilLevel: '\u6ce8\u610f\uff1a\u5831\u916c\u306f{date}\u307e\u3067\u6709\u52b9\u3067\u3059\u3002\n\u30ec\u30d9\u30eb{level}\u4ee5\u4e0a\u306e\u3059\u3079\u3066\u306e\u30d7\u30ec\u30a4\u30e4\u30fc\u304c\u5bfe\u8c61\uff01',
      noteDaily: '\u6ce8\u610f\uff1a\u30ec\u30d9\u30eb{level}\u4ee5\u4e0a\u306e\u3059\u3079\u3066\u306e\u30d7\u30ec\u30a4\u30e4\u30fc\u304c\u5bfe\u8c61\u3002\u30ae\u30d5\u30c8\u306f\u516c\u5f0f\u767a\u8868\u304b\u308924\u6642\u9593\u306e\u307f\u6709\u52b9\u3067\u3059\uff01'
    }
  };

  var LOCALES = { en:'en-US', pt:'pt-BR', de:'de-DE', es:'es-ES', fr:'fr-FR', ja:'ja-JP', ru:'ru-RU', ko:'ko-KR', pl:'pl-PL' };

  // ─── UTILITY FUNCTIONS ───────────────────────────────────

  function getLang() {
    var raw = (document.documentElement.lang || 'en').toLowerCase();
    return UI[raw.substring(0, 2)] ? raw.substring(0, 2) : 'en';
  }

  function escapeHtml(v) {
    return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function t(map, lang) {
    if (!map) return '';
    return map[lang] || map.en || '';
  }

  function titleCaseFromSlug(value) {
    return String(value || '')
      .replace(/\.[^.]+$/, '')
      .split('-')
      .filter(Boolean)
      .map(function (part) {
        if (/^\d+[a-z]*$/i.test(part)) return part;
        return part.charAt(0).toUpperCase() + part.slice(1);
      })
      .join(' ');
  }

  function parseAlexandreGamesLabel(preset) {
    var match = String(preset || '').match(/^alexandre\s*games(?:\s+|$)(.+)?$/i) ||
      String(preset || '').match(/^alexandregames(?:\s+|$)(.+)?$/i);
    if (!match) return '';
    return String(match[1] || '').trim();
  }

  function formatDate(date, lang) {
    return new Date(date + 'T12:00:00').toLocaleDateString(LOCALES[lang] || LOCALES.en, { month: 'long', day: 'numeric' });
  }

  function formatFullDate(date, lang) {
    return new Date(date + 'T12:00:00').toLocaleDateString(LOCALES[lang] || LOCALES.en, {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  function formatDateTime(dt, lang) {
    var d = new Date(dt);
    return d.toLocaleDateString(LOCALES[lang] || LOCALES.en, { month: 'long', day: 'numeric', timeZone: 'UTC' }) +
      ', ' + d.toLocaleTimeString(LOCALES[lang] || LOCALES.en, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC', timeZoneName: 'short' });
  }

  // ─── PARSERS ─────────────────────────────────────────────

  function parseReward(raw) {
    if (typeof raw === 'object') return raw;
    var m = raw.match(/^(.+)\s+x(\d+)$/);
    if (m) return { preset: m[1], qty: parseInt(m[2], 10) };
    var i = raw.lastIndexOf(' ');
    if (i === -1) return { preset: raw, qty: 1 };
    return { preset: raw.substring(0, i), qtyText: raw.substring(i + 1) };
  }

  function parseNote(entry) {
    var n = entry.note || 'hub24h';
    if (n === 'hub24h') return { type: 'hub24h' };
    if (n === 'custom') return { type: 'custom', text: entry.customNote || {} };
    var p = n.split('|');
    if (p[0] === 'hubUntil') return { type: 'hubUntil', until: p[1] };
    if (p[0] === 'until') return { type: 'until', until: p[1] };
    if (p[0] === 'untilLevel') return { type: 'untilLevel', until: p[1], level: p[2] };
    if (p[0] === 'daily') return { type: 'daily', level: p[1] };
    return { type: 'hub24h' };
  }

  // ─── RENDER HELPERS ──────────────────────────────────────

  var EXTRA_REWARD_NAMES = {
    '1h-research-speedup': { ru: 'Ускорение исследований (1 ч)', ko: '연구 가속 1시간', pl: 'Przyspieszenie badań (1 godz.)' },
    '1h-training-speedup': { ru: 'Ускорение обучения (1 ч)', ko: '훈련 가속 1시간', pl: 'Przyspieszenie szkolenia (1 godz.)' },
    '1h-construction-speedup': { ru: 'Ускорение строительства (1 ч)', ko: '건설 가속 1시간', pl: 'Przyspieszenie budowy (1 godz.)' },
    'random-resources-chest-100k': { ru: 'Сундук случайных ресурсов (100 000)', ko: '무작위 자원 상자 10만', pl: 'Skrzynia losowych zasobów (100 000)' },
    'birthday-coin': { ru: 'Монета дня рождения', ko: '생일 코인', pl: 'Moneta urodzinowa' },
    'sweet-treat': { ru: 'Сладкое угощение', ko: '달콤한 간식', pl: 'Słodki przysmak' },
    'holiday-coin': { ru: 'Праздничная монета', ko: '축제 코인', pl: 'Moneta świąteczna' },
    'titan-potion': { ru: 'Зелье титана', ko: '타이탄 물약', pl: 'Mikstura tytana' },
    'elemental-sphere': { ru: 'Сфера стихий', ko: '원소 구체', pl: 'Sfera żywiołów' },
    'haunted-coin': { ru: 'Призрачная монета', ko: '유령 코인', pl: 'Widmowa moneta' },
    'artifact-coin': { ru: 'Монета артефакта', ko: '아티팩트 코인', pl: 'Moneta artefaktów' },
    'small-skin-stone-chest': { ru: 'Малый сундук камней облика', ko: '소형 스킨 스톤 상자', pl: 'Mała skrzynia kamieni skórek' },
    'big-exp-potion': { ru: 'Большое зелье опыта', ko: '대형 경험치 물약', pl: 'Duża mikstura doświadczenia' },
    'titan-skin-stone': { ru: 'Камень облика титана', ko: '타이탄 스킨 스톤', pl: 'Kamień skórki tytana' },
    'Hub lucky ball': { ru: 'Шар удачи Hub', ko: '허브 행운의 공', pl: 'Kula szczęścia Hub' },
    'avatar': { ru: 'Аватар', ko: '아바타', pl: 'Awatar' }
  };

  function resolveReward(raw) {
    var r = parseReward(raw);
    if (r.preset && PRESETS[r.preset]) {
      var p = PRESETS[r.preset];
      return { image: IMG + p.img, alt: p.alt, titles: p.titles, qty: r.qty, qtyText: r.qtyText };
    }
    if (r.preset) {
      var alexandreGamesLabel = parseAlexandreGamesLabel(r.preset);
      if (alexandreGamesLabel) {
        return {
          image: ALEXANDREGAMES_LOGO,
          alt: 'Alexandre Games',
          titles: Object.assign({ en: alexandreGamesLabel }, EXTRA_REWARD_NAMES[alexandreGamesLabel]),
          qty: r.qty,
          qtyText: r.qtyText
        };
      }
    }
    if (r.preset) {
      var fallbackTitle = titleCaseFromSlug(r.preset);
      return {
        image: IMG + r.preset + '.webp',
        alt: fallbackTitle,
        titles: Object.assign({ en: fallbackTitle }, EXTRA_REWARD_NAMES[r.preset]),
        qty: r.qty,
        qtyText: r.qtyText
      };
    }
    return r;
  }

  function renderRewardCell(raw, lang) {
    var c = resolveReward(raw);
    var title = t(c.titles, lang) || c.alt || titleCaseFromSlug(c.preset);
    var qtySuffix = c.qtyText ? c.qtyText : 'x' + (c.qty || 1);
    var label = title + ' ' + qtySuffix;
    var gameName = GAME_NAME[lang] || GAME_NAME.en;
    return '<td><div class="reward-cell">' +
      '<img src="' + escapeHtml(c.image || '') + '" alt="' + escapeHtml(c.alt || title) + '" title="' + escapeHtml(title) + ' - ' + escapeHtml(gameName) + '" loading="lazy">' +
      '<span>' + escapeHtml(label) + '</span>' +
      '</div></td>';
  }

  function renderNote(entry, txt, lang) {
    var note = parseNote(entry);
    if (note.type === 'custom') return escapeHtml(t(note.text, lang)).replace(/\n/g, '<br>');
    if (note.type === 'hub24h') return escapeHtml(txt.hubExpiry24h);
    if (note.type === 'hubUntil') return escapeHtml(txt.hubExpiryUntil.replace('{date}', formatDateTime(note.until, lang)));
    if (note.type === 'until') return escapeHtml(txt.noteUntil.replace('{date}', formatDateTime(note.until, lang)));
    if (note.type === 'untilLevel') return escapeHtml(txt.noteUntilLevel.replace('{date}', formatDateTime(note.until, lang)).replace('{level}', note.level)).replace(/\n/g, '<br>');
    if (note.type === 'daily') return escapeHtml(txt.noteDaily.replace('{level}', note.level));
    return '';
  }

  function renderHubInstructions(entry, txt, lang) {
    return '<div style="font-size:14px; font-style:italic;"><ul>' +
      '<li>\ud83d\udc9d <strong>' + txt.hubHow + '</strong></li>' +
      '<li>1\ufe0f\u20e3 ' + txt.hubStep1 + ' <a href="https://hwa.nexters.com/c/ALEXANDREGAMES" target="_blank">https://hwa.nexters.com/c/ALEXANDREGAMES</a> \u2b05\ufe0f</li>' +
      '<li>2\ufe0f\u20e3 ' + txt.hubStep2 + '</li>' +
      '<li>3\ufe0f\u20e3 ' + txt.hubStep3 + '</li>' +
      '<li>\u23f3 ' + renderNote(entry, txt, lang) + '</li>' +
      '</ul></div>';
  }

  function getHeaderKey(type) {
    if (type === 'hub') return 'hubCode';
    if (type === 'specialTask') return 'specialTaskMission';
    if (type === 'daily') return 'dailyMission';
    return 'specialMission';
  }

  function getCaptionKey(type) {
    if (type === 'hub') return 'hubCaption';
    if (type === 'daily') return 'dailyCaption';
    return 'specialCaption';
  }

  function renderEntry(entry, txt, lang) {
    var captionKey = getCaptionKey(entry.type);
    var headerKey = getHeaderKey(entry.type);
    var codeOrMission = entry.type === 'hub' ? (entry.codeLabels && entry.codeLabels[lang] || entry.code) : entry.mission;
    var rewardHeaders = '';
    var rewardCells = '';
    var i;

    for (i = 0; i < entry.rewards.length; i++) {
      rewardHeaders += '<th>' + escapeHtml(txt.gift) + ' ' + (i + 1) + '</th>';
      rewardCells += renderRewardCell(entry.rewards[i], lang);
    }

    var displayCode;
    if (entry.type === 'hub' && entry.expired) {
      displayCode = escapeHtml(codeOrMission) + '<br>' + escapeHtml(txt.expired);
    } else {
      displayCode = escapeHtml(codeOrMission);
    }

    if (entry.type === 'hub' && !entry.expired && entry.code) {
      displayCode += '<div class="hub-copy-controls">' +
        '<button type="button" class="hub-copy-code" data-copy-code="' +
          escapeHtml(entry.copyCode || entry.code) + '">' + escapeHtml(txt.copyCode) + '</button>' +
        '<span class="hub-copy-status" role="status" aria-live="polite"></span>' +
        '</div>';
    }

    return '<div class="content-wrapper">' +
      '<table class="event-table">' +
      '<caption>' + escapeHtml(txt[captionKey]) + '</caption>' +
      '<thead><tr>' +
      '<th>' + escapeHtml(txt.date) + '</th>' +
      '<th>' + escapeHtml(txt[headerKey]) + '</th>' +
      rewardHeaders +
      '</tr></thead>' +
      '<tbody><tr>' +
      '<td style="text-align:center;">' + escapeHtml(formatDate(entry.date, lang)) + '</td>' +
      '<td style="text-align:center;">' + displayCode + '</td>' +
      rewardCells +
      '</tr></tbody>' +
      '</table>' +
      (entry.type === 'hub'
        ? renderHubInstructions(entry, txt, lang)
        : '<p style="font-size:14px; font-style:italic;">' + renderNote(entry, txt, lang) + '</p>') +
      '</div><hr>';
  }

  function renderRewardText(raw, lang) {
    var reward = resolveReward(raw);
    var title = t(reward.titles, lang) || reward.alt || titleCaseFromSlug(reward.preset);
    var qtySuffix = reward.qtyText ? reward.qtyText : 'x' + (reward.qty || 1);
    return escapeHtml(title + ' ' + qtySuffix);
  }

  function renderHubArchive(entries, txt, lang) {
    if (!entries.length) return '';

    var rows = '';
    var i;
    var j;

    for (i = 0; i < entries.length; i++) {
      var rewards = '';
      for (j = 0; j < entries[i].rewards.length; j++) {
        if (j) rewards += '<br>';
        rewards += renderRewardText(entries[i].rewards[j], lang);
      }

      rows += '<tr>' +
        '<td style="text-align:center; white-space:nowrap;">' + escapeHtml(formatFullDate(entries[i].date, lang)) + '</td>' +
        '<td style="text-align:center;"><strong>' + escapeHtml(entries[i].code) + '</strong></td>' +
        '<td style="text-align:center; white-space:nowrap;">' +
          escapeHtml(entries[i].expires ? formatFullDate(entries[i].expires, lang) : txt.archiveUndefined) +
        '</td>' +
        '<td>' + rewards + '</td>' +
      '</tr>';
    }

    return '<section class="hub-archive-section" aria-labelledby="hub-archive-title">' +
      '<h2 id="hub-archive-title">' + escapeHtml(txt.archiveCaption) + '</h2>' +
      '<details class="hub-archive-details">' +
        '<summary>' + escapeHtml(txt.archiveToggle) + '</summary>' +
        '<div class="content-wrapper">' +
          '<table class="event-table hub-archive-table" aria-labelledby="hub-archive-title">' +
            '<thead><tr>' +
              '<th>' + escapeHtml(txt.date) + '</th>' +
              '<th>' + escapeHtml(txt.archiveCode) + '</th>' +
              '<th>' + escapeHtml(txt.archiveExpiry) + '</th>' +
              '<th>' + escapeHtml(txt.archiveGifts) + '</th>' +
            '</tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</details>' +
    '</section>';
  }

  // ─── MAIN RENDER ─────────────────────────────────────────

  function copyCodeFallback(code) {
    var field = document.createElement('textarea');
    var focused = document.activeElement;
    field.value = code;
    field.readOnly = true;
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.appendChild(field);
    try {
      field.select();
      field.setSelectionRange(0, field.value.length);
      if (!document.execCommand('copy')) throw new Error('Copy failed');
    } finally {
      document.body.removeChild(field);
      if (focused) focused.focus({ preventScroll: true });
    }
  }

  function showCopyDialog(code, txt, trigger) {
    var dialog = document.createElement('dialog');
    dialog.className = 'hub-copy-dialog';
    dialog.setAttribute('aria-labelledby', 'hub-copy-dialog-title');
    dialog.setAttribute('aria-describedby', 'hub-copy-dialog-prompt');
    dialog.innerHTML = '<h2 id="hub-copy-dialog-title">' + escapeHtml(txt.copyDialogTitle) + '</h2>' +
      '<p class="hub-copy-dialog-code"><strong>' + escapeHtml(code) + '</strong></p>' +
      '<p id="hub-copy-dialog-prompt">' + escapeHtml(txt.copyDialogPrompt) + '</p>' +
      '<div class="hub-copy-dialog-actions">' +
        '<a class="hub-copy-code" href="https://hwa.nexters.com/c/ALEXANDREGAMES" target="_blank" rel="noopener noreferrer">' + escapeHtml(txt.openHubStore) + '</a>' +
        '<button type="button" class="hub-copy-code hub-copy-dialog-close" autofocus>' + escapeHtml(txt.closeCopyDialog) + '</button>' +
      '</div>';
    dialog.addEventListener('close', function () {
      dialog.remove();
      trigger.focus({ preventScroll: true });
    });
    dialog.querySelector('button').addEventListener('click', function () { dialog.close(); });
    dialog.querySelector('a').addEventListener('click', function () { dialog.close(); });
    document.body.appendChild(dialog);
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.remove();
    }
  }

  function initCopyButtons(container) {
    container.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-copy-code]');
      if (!button || !container.contains(button) || button.disabled) return;
      var txt = UI[getLang()] || UI.en;
      var status = button.parentNode.querySelector('.hub-copy-status');
      var code = button.getAttribute('data-copy-code');
      button.disabled = true;
      status.textContent = '';

      function finish(success) {
        button.disabled = false;
        status.textContent = success ? txt.codeCopied : txt.copyFailed;
        if (success) showCopyDialog(code, txt, button);
      }

      function fallback() {
        try {
          copyCodeFallback(code);
          finish(true);
        } catch (error) {
          finish(false);
        }
      }

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () { finish(true); }, fallback);
        } else {
          fallback();
        }
      } catch (error) {
        fallback();
      }
    });
  }

  function renderAll(container) {
    var lang = getLang();
    var txt = UI[lang] || UI.en;
    var data = window.HWA_GIFTS || [];
    var html = '<h2>' + escapeHtml(t(PAGE_TITLE, lang)) + '</h2>';
    var i;

    for (i = 0; i < data.length; i++) {
      html += renderEntry(data[i], txt, lang);
    }

    html += renderHubArchive(window.HWA_HUB_ARCHIVE || [], txt, lang);

    container.innerHTML = html;
  }

  // ─── INIT ────────────────────────────────────────────────

  document.addEventListener('DOMContentLoaded', function () {
    var container = document.getElementById('gifts-container');
    if (!container) return;
    renderAll(container);
    initCopyButtons(document);
  });
})();
