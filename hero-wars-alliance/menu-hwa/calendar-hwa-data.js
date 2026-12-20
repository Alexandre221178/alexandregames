/* Alexandre Games — Agama, 21 Dec 2026 – 17 Jan 2027 */
window.CALENDAR_MONTH_HEADER = {
  "en": "Agama • Gifts Above the Tree — December 21, 2026 – January 17, 2027",
  "pt": "Temporada da Agama • Presentes na Árvore — 21 de dezembro de 2026 a 17 de janeiro de 2027",
  "de": "Agamas Saison • Geschenke am Baum — 21. Dezember 2026 bis 17. Januar 2027",
  "es": "Temporada de Agama • Regalos en el árbol — 21 de diciembre de 2026 al 17 de enero de 2027",
  "fr": "Saison d’Agama • Cadeaux dans le sapin — du 21 décembre 2026 au 17 janvier 2027",
  "ja": "アガマのシーズン・ツリーのプレゼント — 2026年12月21日～2027年1月17日"
};

(() => {
  const titles = {
    marthaRelic: {"pt":"📖 Martha — Nova relíquia","en":"📖 Martha — New Relic","de":"📖 Martha — Neues Relikt","es":"📖 Martha — Nueva reliquia","fr":"📖 Martha — Nouvelle relique","ja":"📖 マーサ — 新レリック"},
    agamaTalisman: {"en":"💠 Agama — Talisman of Petrification","pt":"💠 Agama — Talismã da Petrificação","de":"💠 Agama — Talisman der Versteinerung","es":"💠 Agama — Talismán de petrificación","fr":"💠 Agama — Talisman de pétrification","ja":"💠 アガマ — 石化のタリスマン"},
    missions: {"en":"🧩 Relic Season missions","pt":"🧩 Missões da Estação de Relíquias","de":"🧩 Reliktsaison-Aufgaben","es":"🧩 Misiones de reliquias","fr":"🧩 Missions de la saison des reliques","ja":"🧩 レリックシーズンのミッション"},
    debut: {"en":"🦎 Agama — New hero","pt":"🦎 Agama — Nova heroína","de":"🦎 Agama — Neue Heldin","es":"🦎 Agama — Nueva heroína","fr":"🦎 Agama — Nouvelle héroïne","ja":"🦎 新ヒーロー・アガマ"},
    skins: {"en":"👕 Agama — Hexbreaker, Winter & Pearl","pt":"👕 Agama — Hexbreaker, Inverno e Pérola","de":"👕 Agama — Hexbreaker, Winter und Perle","es":"👕 Agama — Hexbreaker, Invierno y Perla","fr":"👕 Agama — Hexbreaker, Hiver et Perle","ja":"👕 アガマ — ヘックスブレイカー・冬・真珠"},
    update: {"en":"🫖 Martha — Skill update","pt":"🫖 Martha — Habilidades melhoradas","de":"🫖 Martha — Verbesserte Fähigkeiten","es":"🫖 Martha — Habilidades mejoradas","fr":"🫖 Martha — Compétences améliorées","ja":"🫖 マーサ — スキル強化"},
    relic: {"en":"📖 Agama — New Relic","pt":"📖 Agama — Nova relíquia","de":"📖 Agama — Neues Relikt","es":"📖 Agama — Nueva reliquia","fr":"📖 Agama — Nouvelle relique","ja":"📖 アガマ — 新レリック"},
    shards: {"en":"🧩 Miu & Electra — Relic Shards (shop)","pt":"🧩 Miu e Electra — Fragmentos de relíquia (loja)","de":"🧩 Miu & Electra — Reliktsplitter (Shop)","es":"🧩 Miu y Electra — Fragmentos de reliquia (tienda)","fr":"🧩 Miu et Electra — Fragments de relique (boutique)","ja":"🧩 ミウとエレクトラ — レリックの欠片（ショップ）"},
    miu: {"en":"👕 Miu — Hexbreaker Skin & Skin+","pt":"👕 Miu — Skin e Skin+ Hexbreaker","de":"👕 Miu — Hexbreaker-Skin und Skin+","es":"👕 Miu — Aspecto y aspecto+ Hexbreaker","fr":"👕 Miu — Skin et skin+ Hexbreaker","ja":"👕 ミウ — ヘックスブレイカースキン・スキン＋"},
    astral: {"en":"👕 Miu & Lian — Astral Skins","pt":"👕 Miu e Lian — Skins Astrais","de":"👕 Miu & Lian — Astral-Skins","es":"👕 Miu y Lian — Aspectos astrales","fr":"👕 Miu et Lian — Skins astrales","ja":"👕 ミウとリアン — アストラルスキン"},
    miuTalisman: {"en":"💠 Miu — Talisman","pt":"💠 Miu — Talismã","de":"💠 Miu — Talisman","es":"💠 Miu — Talismán","fr":"💠 Miu — Talisman","ja":"💠 ミウ — タリスマン"},
    caravan: {"en":"💠 Folio & Satori — Talismans","pt":"💠 Folio e Satori — Talismãs","de":"💠 Folio & Satori — Talismane","es":"💠 Folio y Satori — Talismanes","fr":"💠 Folio et Satori — Talismans","ja":"💠 フォリオとサトリ — タリスマン"},
    satori: {"en":"🧩 Satori — Relic Shards (shop)","pt":"🧩 Satori — Fragmentos de relíquia (loja)","de":"🧩 Satori — Reliktsplitter (Shop)","es":"🧩 Satori — Fragmentos de reliquia (tienda)","fr":"🧩 Satori — Fragments de relique (boutique)","ja":"🧩 サトリ — レリックの欠片（ショップ）"},
    mort: {"en":"👕 Mort — Biomech Skin","pt":"👕 Mort — Skin Biomecânica","de":"👕 Mort — Biomech-Skin","es":"👕 Mort — Aspecto biomecánico","fr":"👕 Mort — Skin biomécanique","ja":"👕 モルト — バイオメカスキン"},
    dorian: {"en":"👕 Dorian — Blazing Skin & Skin+","pt":"👕 Dorian — Skin e Skin+ Flamejantes","de":"👕 Dorian — Flammen-Skin und Skin+","es":"👕 Dorian — Aspecto y aspecto+ ardientes","fr":"👕 Dorian — Skin et skin+ flamboyantes","ja":"👕 ドリアン — 灼熱スキン・スキン＋"},
    folio: {"en":"👕 Folio — Hexbreaker Skin (prize)","pt":"👕 Folio — Skin Hexbreaker (prêmio)","de":"👕 Folio — Hexbreaker-Skin (Preis)","es":"👕 Folio — Aspecto Hexbreaker (premio)","fr":"👕 Folio — Skin Hexbreaker (prix)","ja":"👕 フォリオ — ヘックスブレイカースキン（賞品）"},
    pallant: {"en":"👕 Pallant — Primordial Skin & Skin+","pt":"👕 Pallant — Skin e Skin+ Primordiais","de":"👕 Pallant — Urzeit-Skin und Skin+","es":"👕 Pallant — Aspecto y aspecto+ primordiales","fr":"👕 Pallant — Skin et skin+ primordiales","ja":"👕 パラント — 原初スキン・スキン＋"},
    iyari: {"en":"👕 Iyari — Biomech Skin","pt":"👕 Iyari — Skin Biomecânica","de":"👕 Iyari — Biomech-Skin","es":"👕 Iyari — Aspecto biomecánico","fr":"👕 Iyari — Skin biomécanique","ja":"👕 イヤリ — バイオメカスキン"},
    martha: {"en":"👕 Martha — Hexbreaker Skin & Skin+","pt":"👕 Martha — Skin e Skin+ Hexbreaker","de":"👕 Martha — Hexbreaker-Skin und Skin+","es":"👕 Martha — Aspecto y aspecto+ Hexbreaker","fr":"👕 Martha — Skin et skin+ Hexbreaker","ja":"👕 マーサ — ヘックスブレイカースキン・スキン＋"},
    glove: {"en":"🧤 Martha — Red glove","pt":"🧤 Martha — Luva vermelha","de":"🧤 Martha — Roter Handschuh","es":"🧤 Martha — Guante rojo","fr":"🧤 Martha — Gant rouge","ja":"🧤 マーサ — 赤い手袋"},
    demons: {"en":"👕 Kendle & Xe’Sha — Inner Demons Skin+","pt":"👕 Kendle e Xe’Sha — Skin+ Demônios Interiores","de":"👕 Kendle & Xe’Sha — Innere Dämonen Skin+","es":"👕 Kendle y Xe’Sha — Aspecto+ Demonios interiores","fr":"👕 Kendle et Xe’Sha — Skin+ Démons intérieurs","ja":"👕 ケンドルとセーシャ — 内なる悪魔スキン＋"},
    blazing: {"en":"👕 Kendle & Aidan — Blazing Skin+","pt":"👕 Kendle e Aidan — Skin+ Flamejante","de":"👕 Kendle & Aidan — Flammen-Skin+","es":"👕 Kendle y Aidan — Aspecto+ ardiente","fr":"👕 Kendle et Aidan — Skin+ flamboyante","ja":"👕 ケンドルとエイダン — 灼熱スキン＋"},
    folioAstral: {"en":"👕 Folio — Astral Skin","pt":"👕 Folio — Skin Astral","de":"👕 Folio — Astral-Skin","es":"👕 Folio — Aspecto astral","fr":"👕 Folio — Skin astrale","ja":"👕 フォリオ — アストラルスキン"},
    guide: {"en":"Agama Guide","pt":"Guia da Agama","de":"Agama-Guide","es":"Guía de Agama","fr":"Guide d’Agama","ja":"アガマ攻略"},
    tree: {"en":"🎄 Magic Tree","pt":"🎄 Árvore Mágica","de":"🎄 Magischer Baum","es":"🎄 Árbol mágico","fr":"🎄 Arbre magique","ja":"🎄 魔法のツリー"},
    daily: {"en":"🎁 Holiday Every Day","pt":"🎁 Presentes diários","de":"🎁 Tägliche Geschenke","es":"🎁 Regalos diarios","fr":"🎁 Cadeaux quotidiens","ja":"🎁 毎日のプレゼント"},
    catch: {"en":"🎣 Glorious Catch","pt":"🎣 Pesca Gloriosa","de":"🎣 Glorreicher Fang","es":"🎣 Pesca gloriosa","fr":"🎣 Pêche glorieuse","ja":"🎣 栄光の大漁"},
    wheel: {"en":"🎡 Wheel of Fortune","pt":"🎡 Roda da Fortuna","de":"🎡 Glücksrad","es":"🎡 Rueda de la fortuna","fr":"🎡 Roue de la fortune","ja":"🎡 幸運のルーレット"},
    bingo: {"en":"🎯 Bingo","pt":"🎯 Bingo","de":"🎯 Bingo","es":"🎯 Bingo","fr":"🎯 Bingo","ja":"🎯 ビンゴ"},
    glory: {"en":"🪽 Ascendant Glory","pt":"🪽 Glória Ascendente","de":"🪽 Aufsteigender Ruhm","es":"🪽 Gloria ascendente","fr":"🪽 Gloire ascendante","ja":"🪽 昇華の栄光"},
    balance: {"en":"⚖️ Balance of Power","pt":"⚖️ Equilíbrio de Poder","de":"⚖️ Gleichgewicht der Kräfte","es":"⚖️ Equilibrio de poder","fr":"⚖️ Équilibre des pouvoirs","ja":"⚖️ 力の均衡"},
    roads: {"en":"🛤️ Bountiful Roads","pt":"🛤️ Estradas Prósperas","de":"🛤️ Ertragreiche Straßen","es":"🛤️ Caminos Prósperos","fr":"🛤️ Routes Prospères","ja":"🛤️ 豊かな街道"},
    awakening: {"en":"✨ Ancient Awakening","pt":"✨ Despertar Ancestral","de":"✨ Uraltes Erwachen","es":"✨ Despertar Ancestral","fr":"✨ Éveil ancestral","ja":"✨ 古代の目覚め"},
    seer: {"en":"🔮 Seer's Game Event","de":"Event des Seherspiels","es":"🔮 Evento del Juego de la Vidente","fr":"🔮 Événement du Jeu de la Voyante","pt":"🔮 Evento do Jogo da Vidente","ja":"🔮 予言者のゲームイベント"},
    emeralds: {"en":"💎Emeralds Sale x4","pt":"💎Promoção de Esmeraldas x4","de":"💎Smaragd-Angebot x4","es":"💎Oferta de Esmeraldas x4","fr":"💎Vente d'Émeraudes x4","ja":"💎エメラルドセール x4"},
    outland: {"en":"🔶Outland Chest Discount","pt":"🔶Desconto de Baús do Outland","de":"🔶Rabatt auf Outland-Truhen","es":"🔶Descuento de Cajas del Outland","fr":"🔶Réduction sur les Coffres de l'Outland","ja":"🔶アウトランドチェスト割引)"},
    summoning: {"en":"🟡Summoning Sphere Discount","pt":"🟡 Desconto de Esferas de Invocação","de":"🟡Rabatt auf Beschwörungssphären","es":"🟡Descuento de Esferas de Invocación","fr":"🟡éduction sur les Sphères d'Invocation","ja":"🟡召喚スフィア割引"},
    artifacts: {"en":"📦 Artifact Chest Discount","pt":"📦 Desconto no Baú de Artefatos","de":"📦 Rabatt auf Artefakttruhen","es":"📦 Descuento en cofres de artefactos","fr":"📦 Réduction sur les coffres d’artefacts","ja":"📦 アーティファクトの宝箱割引"},
    elemental: {"en":"🟣Elemental Sphere Discount","pt":"🟣Desconto de Esferas Elementais","de":"🟣Rabatt auf Elementsphären","es":"🟣Descuento de Esferas Elementales","fr":"🟣Réduction sur les Sphères Élémentaires","ja":"🟣エレメンタルスフィア割引"},
    heroic: {"en":"🎁Heroic Chest Discount","pt":"🎁Desconto de Baús Heroicos","de":"🎁Rabatt auf Heroische Truhen","es":"🎁Descuento de Cajas Heroicas","fr":"🎁Réduction sur les Coffres Héroïques","ja":"🎁ヒーローの宝箱割引"}
  };
  const languages = Object.keys(window.CALENDAR_MONTH_HEADER);

  function event(name, href) {
    const links = {};
    for (const lang of languages) {
      links[lang] = href.replace('{lang}', lang);
    }
    return { titles: titles[name], links, noStrip: true };
  }

  const weeks = [
    {
      main: event('glory', '#section1'),
      image: 'hero/miu/miu-400px.webp',
      rewards: ['miu', 'miuTalisman', 'astral', 'shards']
    },
    {
      main: event('roads', '#section2'),
      image: 'events/trade-routes/bountiful-roads-400px.webp',
      rewards: ['caravan', 'satori', 'mort', 'dorian']
    },
    {
      main: event('awakening', '#section3'),
      image: 'titans/pallant/pallant-400px.webp',
      rewards: ['pallant', 'iyari', 'shards']
    },
    {
      main: event('balance', '#section4'),
      image: 'hero/martha/martha-300x260.webp',
      rewards: ['martha', 'glove', 'shards', 'demons', 'blazing', 'folioAstral']
    }
  ];

  // Inclusive dates. The two Glorious Catch rounds reset on January 4.
  const events = [
    ['2026-12-21', '2026-12-21', event('debut', '../characters-guide/agama-{lang}.html')],
    ['2026-12-21', '2026-12-21', event('agamaTalisman', '../characters-guide/agama-{lang}.html#talisman-guide')],
    ['2026-12-21', '2026-12-21', event('skins', '../characters-guide/agama-{lang}.html#skins')],
    ['2026-12-21', '2026-12-21', event('update', '#section1')],
    ['2027-01-04', '2027-01-04', event('relic', '../characters-guide/agama-{lang}.html#relic')],
    ['2027-01-11', '2027-01-11', event('marthaRelic', '#section4')],
    ['2027-01-04', '2027-01-04', event('missions', '../event-hwa/relic-season-event-{lang}.html')],
    ['2027-01-11', '2027-01-11', event('missions', '../event-hwa/relic-season-event-{lang}.html')],
    ['2026-12-21', '2026-12-27', event('tree', '#section1')],
    ['2026-12-21', '2027-01-03', event('daily', '#section5')],
    ['2026-12-31', '2027-01-02', event('bingo', '#section5')],
    ['2027-01-03', '2027-01-05', event('seer', '../event-hwa/seers-game-{lang}.html')],
    ['2027-01-03', '2027-01-05', event('folio', '#section5')],
    ['2026-12-21', '2027-01-03', event('catch', '#section6')],
    ['2027-01-04', '2027-01-17', event('catch', '#section6')],
    ['2026-12-21', '2027-01-17', event('wheel', '#section6')],
    ['2026-12-24', '2026-12-27', event('emeralds', '#section11')],
    ['2026-12-24', '2026-12-25', event('outland', '#section11')],
    ['2026-12-24', '2026-12-25', event('summoning', '#section11')],
    ['2026-12-26', '2026-12-26', event('artifacts', '#section11')],
    ['2026-12-26', '2026-12-27', event('elemental', '#section11')],
    ['2026-12-27', '2026-12-27', event('heroic', '#section11')],
    ['2027-01-08', '2027-01-10', event('emeralds', '#section11')],
    ['2027-01-08', '2027-01-10', event('outland', '#section11')]
  ];

  const days = [];
  const date = new Date('2026-12-21T00:00:00Z');
  for (const week of weeks) {
    const rewards = week.rewards.map(name => ({ titles: titles[name], labelOnly: true }));
    for (let day = 0; day < 7; day++) {
      const iso = date.toISOString().slice(0, 10);
      const month = date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
      days.push({
        ...week.main,
        weekday: date.toLocaleString('en-US', { weekday: 'long', timeZone: 'UTC' }),
        date: month + ', ' + date.getUTCDate(),
        image: '../images/' + week.image,
        alt: week.main.titles.en,
        extra: events.filter(([start, end]) => start <= iso && iso <= end)
          .map(([, , item]) => item).concat(rewards)
      });
      date.setUTCDate(date.getUTCDate() + 1);
    }
  }

  const community = {
    "weekday": "WhatsApp Group",
    "date": "",
    "image": "",
    "alt": "Alexandre Games WhatsApp Group",
    "titles": {
      "en": "🎁 Join our English WhatsApp group for Hero Wars Alliance tips and giveaways!",
      "pt": "🎁 Entre no nosso grupo WhatsApp em Português para dicas de Hero Wars Alliance e sorteios!",
      "es": "🎁 ¡Únete a nuestro grupo de WhatsApp en inglés para consejos de Hero Wars Alliance y sorteos!",
      "de": "🎁 Trete unserer englischen WhatsApp-Gruppe für Hero Wars Alliance-Tipps und Gewinnspiele bei!",
      "fr": "🎁 Rejoignez notre groupe WhatsApp en anglais pour des conseils et des giveaways sur Hero Wars Alliance !",
      "ja": "🎁 英語のWhatsAppグループに参加して、ヒーローウォーズアライアンスのヒントやギブアウェイをゲット！"
    },
    "links": {
      "en": "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY",
      "de": "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY",
      "es": "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY",
      "fr": "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY",
      "pt": "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY",
      "ja": "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY"
    },
    "noStrip": true,
    "extra": [
      {
        "titles": {
          "en": " ",
          "pt": " ",
          "de": " ",
          "es": " ",
          "fr": " ",
          "ja": " "
        },
        "labelOnly": true
      },
      {
        "titles": {
          "en": "Join Alexandre Games Discord",
          "pt": "Entre no Discord Alexandre Games",
          "de": "Tritt dem Alexandre Games Discord bei",
          "es": "Únete al Discord de Alexandre Games",
          "fr": "Rejoignez le Discord Alexandre Games",
          "ja": "Alexandre Games Discordに参加しよう"
        },
        "links": {
          "en": "https://discord.gg/37BRnhBv6r",
          "pt": "https://discord.gg/37BRnhBv6r",
          "de": "https://discord.gg/37BRnhBv6r",
          "es": "https://discord.gg/37BRnhBv6r",
          "fr": "https://discord.gg/37BRnhBv6r",
          "ja": "https://discord.gg/37BRnhBv6r"
        },
        "noStrip": true
      }
    ]
  };
  window.CALENDAR_DATA = [
    ...days,
    community,
    {
      ...event('guide', '../characters-guide/agama-{lang}.html'),
      weekday: 'Season - Guide',
      date: '',
      image: '../images/hero/agama/agama-400px.webp',
      alt: 'Agama'
    }
  ];
})();
