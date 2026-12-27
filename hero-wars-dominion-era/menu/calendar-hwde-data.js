/*  Calendar data for Hero Wars: Dominion Era
  npm run update-calendar-hwde
*/
/* Calendar data for Hero Wars: Dominion Era */
// ===================== texto em branco com cor branca para colocar informacoes =====================
/*     
{
  titles: { en: "quando nao tem link", pt: "", de: "", es: "", fr: "", ja: "" },
  labelOnly: true
},

{
  titles: { en: "", de: "", es: "", fr: "", pt: "", ja: "" },
  links: { en: "../../", de: "", es: "", fr: "", pt: "", ja: "" },       
  noStrip: true
},  

hero: 🦸masculino e 🦸‍♀️feminino
skin: 🥋masculino skin 👗feminino 

{
        titles: { en: "🌀Event: Random Hero or New Umbra Titan sem link", pt: "", de: "", es: "", fr: "", ja: "" },
        labelOnly: true,
      },
*/      
// Título do mês do calendário npm run update-calendar-hwde
window.CALENDAR_MONTH_HEADER = {
  "en": "Drayne & Cosmic Season — December 28, 2026–January 24, 2027",
  "pt": "Drayne e a Temporada Cósmica — 28 de dezembro de 2026 a 24 de janeiro de 2027",
  "de": "Drayne und die kosmische Saison — 28. Dezember 2026 bis 24. Januar 2027",
  "es": "Drayne y la temporada cósmica — del 28 de diciembre de 2026 al 24 de enero de 2027",
  "fr": "Drayne et la saison cosmique — du 28 décembre 2026 au 24 janvier 2027",
  "ja": "ドレイン＆コズミックシーズン — 2026年12月28日〜2027年1月24日"
};

window.CALENDAR_DATA = [
  {
    "weekday": "Monday",
    "date": "Dec, 28",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Preorder", "pt": "🦸 Pré-venda do Drayne", "de": "🦸 Draynes Vorbestellung", "es": "🦸 Reserva de Drayne", "fr": "🦸 Précommande de Drayne", "ja": "🦸 ドレインの先行予約" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🗺️Heroes' Area of Conquest", "pt": "🗺️Área de Conquista de Heróis", "de": "🗺️Eroberungsgebiet der Helden", "es": "🗺️Área de Conquista de Héroes", "fr": "🗺️Zone de Conquête des Héros", "ja": "🗺️英雄の征服エリア" },
        "links": { "en": "../../hero-wars-dominion-era/events/area-of-conquest-en.html", "pt": "../../hero-wars-dominion-era/events/area-of-conquest-pt.html", "de": "../../hero-wars-dominion-era/events/area-of-conquest-de.html", "es": "../../hero-wars-dominion-era/events/area-of-conquest-es.html", "fr": "../../hero-wars-dominion-era/events/area-of-conquest-fr.html", "ja": "../../hero-wars-dominion-era/events/area-of-conquest-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🏅 Cosmic Season begins", "pt": "🏅 Início da Temporada Cósmica", "de": "🏅 Beginn der kosmischen Saison", "es": "🏅 Comienza la temporada cósmica", "fr": "🏅 Début de la saison cosmique", "ja": "🏅 コズミックシーズン開始" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🥋 Drayne: New Angelic Skin", "pt": "🥋 Drayne: Nova Skin Angelical", "de": "🥋 Drayne: Neuer Engelsskin", "es": "🥋 Drayne: Nuevo aspecto angelical", "fr": "🥋 Drayne: Nouveau skin angélique", "ja": "🥋 Drayne: 新しい天使スキン" },
        "labelOnly": true
      },
      {
        "titles": { "en": "👗 Byrna: New Winter Skin", "pt": "👗 Byrna: Nova Skin de Inverno", "de": "👗 Byrna: Neuer Winterskin", "es": "👗 Byrna: Nuevo aspecto invernal", "fr": "👗 Byrna: Nouveau skin hivernal", "ja": "👗 Byrna: 新しい冬季スキン" },
        "links": { "en": "../../hero-wars-dominion-era/characters/byrna-en.html", "pt": "../../hero-wars-dominion-era/characters/byrna-pt.html", "de": "../../hero-wars-dominion-era/characters/byrna-de.html", "es": "../../hero-wars-dominion-era/characters/byrna-es.html", "fr": "../../hero-wars-dominion-era/characters/byrna-fr.html", "ja": "../../hero-wars-dominion-era/characters/byrna-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🥋 Guus: New Hot Skin", "pt": "🥋 Guus: Nova Skin Quente", "de": "🥋 Guus: Neuer heißer Skin", "es": "🥋 Guus: Nuevo aspecto ardiente", "fr": "🥋 Guus: Nouveau skin brûlant", "ja": "🥋 Guus: 新しいホットスキン" },
        "links": { "en": "../../hero-wars-dominion-era/characters/guus-en.html", "pt": "../../hero-wars-dominion-era/characters/guus-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🥋 Fluffy: Demonic Skin — Full Unlock", "pt": "🥋 Fluffy: Skin Demoníaca — Desbloqueio completo", "de": "🥋 Fluffy: Dämonischer Skin — vollständig freigeschaltet", "es": "🥋 Fluffy: Aspecto demoníaco — desbloqueo completo", "fr": "🥋 Fluffy: Skin démoniaque — déblocage complet", "ja": "🥋 Fluffy: 悪魔スキン完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/characters/fluffy-en.html", "pt": "../../hero-wars-dominion-era/characters/fluffy-pt.html", "de": "../../hero-wars-dominion-era/characters/fluffy-de.html", "es": "../../hero-wars-dominion-era/characters/fluffy-es.html", "fr": "../../hero-wars-dominion-era/characters/fluffy-fr.html", "ja": "../../hero-wars-dominion-era/characters/fluffy-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "👗 Somna: Demonic Skin — Full Unlock", "pt": "👗 Somna: Skin Demoníaca — Desbloqueio completo", "de": "👗 Somna: Dämonischer Skin — vollständig freigeschaltet", "es": "👗 Somna: Aspecto demoníaco — desbloqueo completo", "fr": "👗 Somna: Skin démoniaque — déblocage complet", "ja": "👗 Somna: 悪魔スキン完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/characters/somna-en.html", "pt": "../../hero-wars-dominion-era/characters/somna-pt.html", "de": "../../hero-wars-dominion-era/characters/somna-de.html", "es": "../../hero-wars-dominion-era/characters/somna-es.html", "fr": "../../hero-wars-dominion-era/characters/somna-fr.html", "ja": "../../hero-wars-dominion-era/characters/somna-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Tuesday",
    "date": "Dec, 29",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Preorder", "pt": "🦸 Pré-venda do Drayne", "de": "🦸 Draynes Vorbestellung", "es": "🦸 Reserva de Drayne", "fr": "🦸 Précommande de Drayne", "ja": "🦸 ドレインの先行予約" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🗺️Heroes' Area of Conquest", "pt": "🗺️Área de Conquista de Heróis", "de": "🗺️Eroberungsgebiet der Helden", "es": "🗺️Área de Conquista de Héroes", "fr": "🗺️Zone de Conquête des Héros", "ja": "🗺️英雄の征服エリア" },
        "links": { "en": "../../hero-wars-dominion-era/events/area-of-conquest-en.html", "pt": "../../hero-wars-dominion-era/events/area-of-conquest-pt.html", "de": "../../hero-wars-dominion-era/events/area-of-conquest-de.html", "es": "../../hero-wars-dominion-era/events/area-of-conquest-es.html", "fr": "../../hero-wars-dominion-era/events/area-of-conquest-fr.html", "ja": "../../hero-wars-dominion-era/events/area-of-conquest-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Wednesday",
    "date": "Dec, 30",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Preorder", "pt": "🦸 Pré-venda do Drayne", "de": "🦸 Draynes Vorbestellung", "es": "🦸 Reserva de Drayne", "fr": "🦸 Précommande de Drayne", "ja": "🦸 ドレインの先行予約" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🗺️Heroes' Area of Conquest", "pt": "🗺️Área de Conquista de Heróis", "de": "🗺️Eroberungsgebiet der Helden", "es": "🗺️Área de Conquista de Héroes", "fr": "🗺️Zone de Conquête des Héros", "ja": "🗺️英雄の征服エリア" },
        "links": { "en": "../../hero-wars-dominion-era/events/area-of-conquest-en.html", "pt": "../../hero-wars-dominion-era/events/area-of-conquest-pt.html", "de": "../../hero-wars-dominion-era/events/area-of-conquest-de.html", "es": "../../hero-wars-dominion-era/events/area-of-conquest-es.html", "fr": "../../hero-wars-dominion-era/events/area-of-conquest-fr.html", "ja": "../../hero-wars-dominion-era/events/area-of-conquest-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Thursday",
    "date": "Dec, 31",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Preorder", "pt": "🦸 Pré-venda do Drayne", "de": "🦸 Draynes Vorbestellung", "es": "🦸 Reserva de Drayne", "fr": "🦸 Précommande de Drayne", "ja": "🦸 ドレインの先行予約" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🗺️Heroes' Area of Conquest", "pt": "🗺️Área de Conquista de Heróis", "de": "🗺️Eroberungsgebiet der Helden", "es": "🗺️Área de Conquista de Héroes", "fr": "🗺️Zone de Conquête des Héros", "ja": "🗺️英雄の征服エリア" },
        "links": { "en": "../../hero-wars-dominion-era/events/area-of-conquest-en.html", "pt": "../../hero-wars-dominion-era/events/area-of-conquest-pt.html", "de": "../../hero-wars-dominion-era/events/area-of-conquest-de.html", "es": "../../hero-wars-dominion-era/events/area-of-conquest-es.html", "fr": "../../hero-wars-dominion-era/events/area-of-conquest-fr.html", "ja": "../../hero-wars-dominion-era/events/area-of-conquest-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "⚔️ Heroes' Cosmic Battle", "pt": "⚔️ Batalha Cósmica dos Heróis", "de": "⚔️ Kosmischer Kampf der Helden", "es": "⚔️ Batalla Cósmica de Héroes", "fr": "⚔️ Bataille Cosmique des Héros", "ja": "⚔️ ヒーローの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/hero-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/hero-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/hero-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/hero-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/hero-cosmic-battle-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Friday",
    "date": "Jan, 01",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Preorder", "pt": "🦸 Pré-venda do Drayne", "de": "🦸 Draynes Vorbestellung", "es": "🦸 Reserva de Drayne", "fr": "🦸 Précommande de Drayne", "ja": "🦸 ドレインの先行予約" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "⚔️ Heroes' Cosmic Battle", "pt": "⚔️ Batalha Cósmica dos Heróis", "de": "⚔️ Kosmischer Kampf der Helden", "es": "⚔️ Batalla Cósmica de Héroes", "fr": "⚔️ Bataille Cosmique des Héros", "ja": "⚔️ ヒーローの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/hero-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/hero-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/hero-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/hero-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/hero-cosmic-battle-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🎡 Fate's Wish", "pt": "🎡 Desejo do Destino", "de": "🎡 Schicksalswunsch", "es": "🎡 Deseo del Destino", "fr": "🎡 Vœu du Destin", "ja": "🎡 運命の願い" },
        "links": { "en": "../../hero-wars-dominion-era/events/fates-wish-en.html", "pt": "../../hero-wars-dominion-era/events/fates-wish-pt.html", "de": "../../hero-wars-dominion-era/events/fates-wish-de.html", "es": "../../hero-wars-dominion-era/events/fates-wish-es.html", "fr": "../../hero-wars-dominion-era/events/fates-wish-fr.html", "ja": "../../hero-wars-dominion-era/events/fates-wish-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emeralds Sale x5", "pt": "💎Promoção de Esmeraldas x5", "de": "💎Smaragd-Angebot x5", "es": "💎Oferta de Esmeraldas x5", "fr": "💎Vente d'Émeraudes x5", "ja": "💎エメラルドセール x5" },
        "links": { "en": "#section5", "pt": "#section5", "de": "#section5", "es": "#section5", "fr": "#section5", "ja": "#section5" },
        "noStrip": true
      },
      {
        "titles": { "en": "🥋 Aidan: Demonic Skin — Full Unlock", "pt": "🥋 Aidan: Skin Demoníaca — Desbloqueio completo", "de": "🥋 Aidan: Dämonischer Skin — vollständig freigeschaltet", "es": "🥋 Aidan: Aspecto demoníaco — desbloqueo completo", "fr": "🥋 Aidan: Skin démoniaque — déblocage complet", "ja": "🥋 Aidan: 悪魔スキン完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/characters/aidan-en.html", "pt": "../../hero-wars-dominion-era/characters/aidan-pt.html", "de": "../../hero-wars-dominion-era/characters/aidan-de.html", "es": "../../hero-wars-dominion-era/characters/aidan-es.html", "fr": "../../hero-wars-dominion-era/characters/aidan-fr.html", "ja": "../../hero-wars-dominion-era/characters/aidan-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "👗 Kayla: Demonic Skin — Full Unlock", "pt": "👗 Kayla: Skin Demoníaca — Desbloqueio completo", "de": "👗 Kayla: Dämonischer Skin — vollständig freigeschaltet", "es": "👗 Kayla: Aspecto demoníaco — desbloqueo completo", "fr": "👗 Kayla: Skin démoniaque — déblocage complet", "ja": "👗 Kayla: 悪魔スキン完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/characters/kayla-en.html", "pt": "../../hero-wars-dominion-era/characters/kayla-pt.html", "de": "../../hero-wars-dominion-era/characters/kayla-de.html", "es": "../../hero-wars-dominion-era/characters/kayla-es.html", "fr": "../../hero-wars-dominion-era/characters/kayla-fr.html", "ja": "../../hero-wars-dominion-era/characters/kayla-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Saturday",
    "date": "Jan, 02",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Preorder", "pt": "🦸 Pré-venda do Drayne", "de": "🦸 Draynes Vorbestellung", "es": "🦸 Reserva de Drayne", "fr": "🦸 Précommande de Drayne", "ja": "🦸 ドレインの先行予約" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "⚔️ Heroes' Cosmic Battle", "pt": "⚔️ Batalha Cósmica dos Heróis", "de": "⚔️ Kosmischer Kampf der Helden", "es": "⚔️ Batalla Cósmica de Héroes", "fr": "⚔️ Bataille Cosmique des Héros", "ja": "⚔️ ヒーローの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/hero-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/hero-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/hero-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/hero-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/hero-cosmic-battle-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Sunday",
    "date": "Jan, 03",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Preorder", "pt": "🦸 Pré-venda do Drayne", "de": "🦸 Draynes Vorbestellung", "es": "🦸 Reserva de Drayne", "fr": "🦸 Précommande de Drayne", "ja": "🦸 ドレインの先行予約" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "⚔️ Heroes' Cosmic Battle", "pt": "⚔️ Batalha Cósmica dos Heróis", "de": "⚔️ Kosmischer Kampf der Helden", "es": "⚔️ Batalla Cósmica de Héroes", "fr": "⚔️ Bataille Cosmique des Héros", "ja": "⚔️ ヒーローの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/hero-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/hero-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/hero-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/hero-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/hero-cosmic-battle-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Monday",
    "date": "Jan, 04",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Tuesday",
    "date": "Jan, 05",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Wednesday",
    "date": "Jan, 06",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Thursday",
    "date": "Jan, 07",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🥋 Dante: Oblivion Skin — Full Unlock", "pt": "🥋 Dante: Skin Oblivion — Desbloqueio completo", "de": "🥋 Dante: Oblivion-Skin — vollständig freigeschaltet", "es": "🥋 Dante: Aspecto del olvido — desbloqueo completo", "fr": "🥋 Dante: Skin de l’oubli — déblocage complet", "ja": "🥋 Dante: 忘却スキン完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/characters/dante-en.html", "pt": "../../hero-wars-dominion-era/characters/dante-pt.html", "de": "../../hero-wars-dominion-era/characters/dante-de.html", "es": "../../hero-wars-dominion-era/characters/dante-es.html", "fr": "../../hero-wars-dominion-era/characters/dante-fr.html", "ja": "../../hero-wars-dominion-era/characters/dante-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Friday",
    "date": "Jan, 08",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🔮Seer's Game", "pt": "🔮Jogo do Vidente", "de": "🔮Spiel des Sehers", "es": "🔮Juego del Vidente", "fr": "🔮Jeu du Voyant", "ja": "🔮予言者のゲーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/seers-game-hwde-en.html", "pt": "../../hero-wars-dominion-era/events/seers-game-hwde-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emeralds Sale x4", "pt": "💎Promoção de Esmeraldas x4", "de": "💎Smaragd-Angebot x4", "es": "💎Oferta de Esmeraldas x4", "fr": "💎Vente d'Émeraudes x4", "ja": "💎エメラルドセール x4" },
        "links": { "en": "#section5", "pt": "#section5", "de": "#section5", "es": "#section5", "fr": "#section5", "ja": "#section5" },
        "noStrip": true
      },
      {
        "titles": { "en": "👗 Somna: New Space Skin", "pt": "👗 Somna: Nova Skin Espacial", "de": "👗 Somna: Neuer Weltraumskin", "es": "👗 Somna: Nuevo aspecto espacial", "fr": "👗 Somna: Nouveau skin spatial", "ja": "👗 Somna: 新しい宇宙スキン" },
        "links": { "en": "../../hero-wars-dominion-era/characters/somna-en.html", "pt": "../../hero-wars-dominion-era/characters/somna-pt.html", "de": "../../hero-wars-dominion-era/characters/somna-de.html", "es": "../../hero-wars-dominion-era/characters/somna-es.html", "fr": "../../hero-wars-dominion-era/characters/somna-fr.html", "ja": "../../hero-wars-dominion-era/characters/somna-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Saturday",
    "date": "Jan, 09",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🔮Seer's Game", "pt": "🔮Jogo do Vidente", "de": "🔮Spiel des Sehers", "es": "🔮Juego del Vidente", "fr": "🔮Jeu du Voyant", "ja": "🔮予言者のゲーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/seers-game-hwde-en.html", "pt": "../../hero-wars-dominion-era/events/seers-game-hwde-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Sunday",
    "date": "Jan, 10",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🔮Seer's Game", "pt": "🔮Jogo do Vidente", "de": "🔮Spiel des Sehers", "es": "🔮Juego del Vidente", "fr": "🔮Jeu du Voyant", "ja": "🔮予言者のゲーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/seers-game-hwde-en.html", "pt": "../../hero-wars-dominion-era/events/seers-game-hwde-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Monday",
    "date": "Jan, 11",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Adventure", "pt": "🦸 Aventura do Drayne", "de": "🦸 Draynes Abenteuer", "es": "🦸 Aventura de Drayne", "fr": "🦸 Aventure de Drayne", "ja": "🦸 ドレインの冒険" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🏰 Territory of Titans", "pt": "🏰 Território dos Titãs", "de": "🏰 Territorium der Titanen", "es": "🏰 Territorio de los Titanes", "fr": "🏰 Territoire des Titans", "ja": "🏰 タイタンの領域" },
        "links": { "en": "../../hero-wars-dominion-era/events/territory-of-titans-en.html", "pt": "../../hero-wars-dominion-era/events/territory-of-titans-pt.html", "de": "../../hero-wars-dominion-era/events/territory-of-titans-de.html", "es": "../../hero-wars-dominion-era/events/territory-of-titans-es.html", "fr": "../../hero-wars-dominion-era/events/territory-of-titans-fr.html", "ja": "../../hero-wars-dominion-era/events/territory-of-titans-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Tuesday",
    "date": "Jan, 12",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Adventure", "pt": "🦸 Aventura do Drayne", "de": "🦸 Draynes Abenteuer", "es": "🦸 Aventura de Drayne", "fr": "🦸 Aventure de Drayne", "ja": "🦸 ドレインの冒険" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🏰 Territory of Titans", "pt": "🏰 Território dos Titãs", "de": "🏰 Territorium der Titanen", "es": "🏰 Territorio de los Titanes", "fr": "🏰 Territoire des Titans", "ja": "🏰 タイタンの領域" },
        "links": { "en": "../../hero-wars-dominion-era/events/territory-of-titans-en.html", "pt": "../../hero-wars-dominion-era/events/territory-of-titans-pt.html", "de": "../../hero-wars-dominion-era/events/territory-of-titans-de.html", "es": "../../hero-wars-dominion-era/events/territory-of-titans-es.html", "fr": "../../hero-wars-dominion-era/events/territory-of-titans-fr.html", "ja": "../../hero-wars-dominion-era/events/territory-of-titans-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Wednesday",
    "date": "Jan, 13",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Adventure", "pt": "🦸 Aventura do Drayne", "de": "🦸 Draynes Abenteuer", "es": "🦸 Aventura de Drayne", "fr": "🦸 Aventure de Drayne", "ja": "🦸 ドレインの冒険" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🏰 Territory of Titans", "pt": "🏰 Território dos Titãs", "de": "🏰 Territorium der Titanen", "es": "🏰 Territorio de los Titanes", "fr": "🏰 Territoire des Titans", "ja": "🏰 タイタンの領域" },
        "links": { "en": "../../hero-wars-dominion-era/events/territory-of-titans-en.html", "pt": "../../hero-wars-dominion-era/events/territory-of-titans-pt.html", "de": "../../hero-wars-dominion-era/events/territory-of-titans-de.html", "es": "../../hero-wars-dominion-era/events/territory-of-titans-es.html", "fr": "../../hero-wars-dominion-era/events/territory-of-titans-fr.html", "ja": "../../hero-wars-dominion-era/events/territory-of-titans-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Thursday",
    "date": "Jan, 14",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Adventure", "pt": "🦸 Aventura do Drayne", "de": "🦸 Draynes Abenteuer", "es": "🦸 Aventura de Drayne", "fr": "🦸 Aventure de Drayne", "ja": "🦸 ドレインの冒険" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🏰 Territory of Titans", "pt": "🏰 Território dos Titãs", "de": "🏰 Territorium der Titanen", "es": "🏰 Territorio de los Titanes", "fr": "🏰 Territoire des Titans", "ja": "🏰 タイタンの領域" },
        "links": { "en": "../../hero-wars-dominion-era/events/territory-of-titans-en.html", "pt": "../../hero-wars-dominion-era/events/territory-of-titans-pt.html", "de": "../../hero-wars-dominion-era/events/territory-of-titans-de.html", "es": "../../hero-wars-dominion-era/events/territory-of-titans-es.html", "fr": "../../hero-wars-dominion-era/events/territory-of-titans-fr.html", "ja": "../../hero-wars-dominion-era/events/territory-of-titans-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🌌 Titans' Cosmic Battle", "pt": "🌌 Batalha Cósmica dos Titãs", "de": "🌌 Kosmischer Kampf der Titanen", "es": "🌌 Batalla Cósmica de Titanes", "fr": "🌌 Bataille Cosmique des Titans", "ja": "🌌 タイタンの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/titan-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/titan-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/titan-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/titan-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/titan-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/titan-cosmic-battle-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "⚔️ Best Teams for Titan Cosmic Battle", "pt": "⚔️ Melhores Equipes para a Batalha Cósmica dos Titãs", "de": "⚔️ Beste Teams für den kosmischen Kampf der Titanen", "es": "⚔️ Mejores equipos para la batalla cósmica de titanes", "fr": "⚔️ Meilleures équipes pour la bataille cosmique des Titans", "ja": "⚔️ タイタン宇宙戦の最強チーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/titan-cosmic-battle-best-teams-en.html", "pt": "", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Friday",
    "date": "Jan, 15",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Adventure", "pt": "🦸 Aventura do Drayne", "de": "🦸 Draynes Abenteuer", "es": "🦸 Aventura de Drayne", "fr": "🦸 Aventure de Drayne", "ja": "🦸 ドレインの冒険" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🌌 Titans' Cosmic Battle", "pt": "🌌 Batalha Cósmica dos Titãs", "de": "🌌 Kosmischer Kampf der Titanen", "es": "🌌 Batalla Cósmica de Titanes", "fr": "🌌 Bataille Cosmique des Titans", "ja": "🌌 タイタンの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/titan-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/titan-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/titan-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/titan-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/titan-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/titan-cosmic-battle-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "⚔️ Best Teams for Titan Cosmic Battle", "pt": "⚔️ Melhores Equipes para a Batalha Cósmica dos Titãs", "de": "⚔️ Beste Teams für den kosmischen Kampf der Titanen", "es": "⚔️ Mejores equipos para la batalla cósmica de titanes", "fr": "⚔️ Meilleures équipes pour la bataille cosmique des Titans", "ja": "⚔️ タイタン宇宙戦の最強チーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/titan-cosmic-battle-best-teams-en.html", "pt": "", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🎡 Fate's Wish", "pt": "🎡 Desejo do Destino", "de": "🎡 Schicksalswunsch", "es": "🎡 Deseo del Destino", "fr": "🎡 Vœu du Destin", "ja": "🎡 運命の願い" },
        "links": { "en": "../../hero-wars-dominion-era/events/fates-wish-en.html", "pt": "../../hero-wars-dominion-era/events/fates-wish-pt.html", "de": "../../hero-wars-dominion-era/events/fates-wish-de.html", "es": "../../hero-wars-dominion-era/events/fates-wish-es.html", "fr": "../../hero-wars-dominion-era/events/fates-wish-fr.html", "ja": "../../hero-wars-dominion-era/events/fates-wish-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emeralds Sale x4", "pt": "💎Promoção de Esmeraldas x4", "de": "💎Smaragd-Angebot x4", "es": "💎Oferta de Esmeraldas x4", "fr": "💎Vente d'Émeraudes x4", "ja": "💎エメラルドセール x4" },
        "links": { "en": "#section5", "pt": "#section5", "de": "#section5", "es": "#section5", "fr": "#section5", "ja": "#section5" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Saturday",
    "date": "Jan, 16",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Adventure", "pt": "🦸 Aventura do Drayne", "de": "🦸 Draynes Abenteuer", "es": "🦸 Aventura de Drayne", "fr": "🦸 Aventure de Drayne", "ja": "🦸 ドレインの冒険" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🌌 Titans' Cosmic Battle", "pt": "🌌 Batalha Cósmica dos Titãs", "de": "🌌 Kosmischer Kampf der Titanen", "es": "🌌 Batalla Cósmica de Titanes", "fr": "🌌 Bataille Cosmique des Titans", "ja": "🌌 タイタンの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/titan-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/titan-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/titan-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/titan-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/titan-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/titan-cosmic-battle-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "⚔️ Best Teams for Titan Cosmic Battle", "pt": "⚔️ Melhores Equipes para a Batalha Cósmica dos Titãs", "de": "⚔️ Beste Teams für den kosmischen Kampf der Titanen", "es": "⚔️ Mejores equipos para la batalla cósmica de titanes", "fr": "⚔️ Meilleures équipes pour la bataille cosmique des Titans", "ja": "⚔️ タイタン宇宙戦の最強チーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/titan-cosmic-battle-best-teams-en.html", "pt": "", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Sunday",
    "date": "Jan, 17",
    "image": "../../imagens/image-shared/drayne-300px.webp",
    "alt": "Drayne",
    "titles": { "en": "🦸 Drayne’s Adventure", "pt": "🦸 Aventura do Drayne", "de": "🦸 Draynes Abenteuer", "es": "🦸 Aventura de Drayne", "fr": "🦸 Aventure de Drayne", "ja": "🦸 ドレインの冒険" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🌌 Titans' Cosmic Battle", "pt": "🌌 Batalha Cósmica dos Titãs", "de": "🌌 Kosmischer Kampf der Titanen", "es": "🌌 Batalla Cósmica de Titanes", "fr": "🌌 Bataille Cosmique des Titans", "ja": "🌌 タイタンの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/titan-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/titan-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/titan-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/titan-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/titan-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/titan-cosmic-battle-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "⚔️ Best Teams for Titan Cosmic Battle", "pt": "⚔️ Melhores Equipes para a Batalha Cósmica dos Titãs", "de": "⚔️ Beste Teams für den kosmischen Kampf der Titanen", "es": "⚔️ Mejores equipos para la batalla cósmica de titanes", "fr": "⚔️ Meilleures équipes pour la bataille cosmique des Titans", "ja": "⚔️ タイタン宇宙戦の最強チーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/titan-cosmic-battle-best-teams-en.html", "pt": "", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "👗 Alecto: Mechanical Skin — Full Unlock", "pt": "👗 Alecto: Skin Mecânica — Desbloqueio completo", "de": "👗 Alecto: Mechanischer Skin — vollständig freigeschaltet", "es": "👗 Alecto: Aspecto mecánico — desbloqueo completo", "fr": "👗 Alecto: Skin mécanique — déblocage complet", "ja": "👗 Alecto: メカニカルスキン完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/titans/alecto-en.html", "pt": "../../hero-wars-dominion-era/titans/alecto-pt.html", "de": "../../hero-wars-dominion-era/titans/alecto-de.html", "es": "../../hero-wars-dominion-era/titans/alecto-es.html", "fr": "../../hero-wars-dominion-era/titans/alecto-fr.html", "ja": "../../hero-wars-dominion-era/titans/alecto-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Monday",
    "date": "Jan, 18",
    "image": "../../imagens/image-shared/markus-300px.webp",
    "alt": "Markus",
    "titles": { "en": "🦸 Markus’s Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Markus", "de": "🦸 Markus’ Aufstiegsabenteuer", "es": "🦸 Aventura de ascensión de Markus", "fr": "🦸 Aventure d’ascension de Markus", "ja": "🦸 マーカスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "👗 Nebula: New Paragon Skin", "pt": "👗 Nebula: Nova Skin Paragon", "de": "👗 Nebula: Neuer Paragon-Skin", "es": "👗 Nebula: Nuevo aspecto Paragon", "fr": "👗 Nebula: Nouveau skin Paragon", "ja": "👗 Nebula: 新しいパラゴンスキン" },
        "links": { "en": "../../hero-wars-dominion-era/characters/nebula-en.html", "pt": "../../hero-wars-dominion-era/characters/nebula-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Tuesday",
    "date": "Jan, 19",
    "image": "../../imagens/image-shared/markus-300px.webp",
    "alt": "Markus",
    "titles": { "en": "🦸 Markus’s Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Markus", "de": "🦸 Markus’ Aufstiegsabenteuer", "es": "🦸 Aventura de ascensión de Markus", "fr": "🦸 Aventure d’ascension de Markus", "ja": "🦸 マーカスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Wednesday",
    "date": "Jan, 20",
    "image": "../../imagens/image-shared/markus-300px.webp",
    "alt": "Markus",
    "titles": { "en": "🦸 Markus’s Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Markus", "de": "🦸 Markus’ Aufstiegsabenteuer", "es": "🦸 Aventura de ascensión de Markus", "fr": "🦸 Aventure d’ascension de Markus", "ja": "🦸 マーカスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Thursday",
    "date": "Jan, 21",
    "image": "../../imagens/image-shared/markus-300px.webp",
    "alt": "Markus",
    "titles": { "en": "🦸 Markus’s Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Markus", "de": "🦸 Markus’ Aufstiegsabenteuer", "es": "🦸 Aventura de ascensión de Markus", "fr": "🦸 Aventure d’ascension de Markus", "ja": "🦸 マーカスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🔮Seer's Game", "pt": "🔮Jogo do Vidente", "de": "🔮Spiel des Sehers", "es": "🔮Juego del Vidente", "fr": "🔮Jeu du Voyant", "ja": "🔮予言者のゲーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/seers-game-hwde-en.html", "pt": "../../hero-wars-dominion-era/events/seers-game-hwde-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🥋 Eden: New Mechanical Skin", "pt": "🥋 Eden: Nova Skin Mecânica", "de": "🥋 Eden: Neuer mechanischer Skin", "es": "🥋 Eden: Nuevo aspecto mecánico", "fr": "🥋 Eden: Nouveau skin mécanique", "ja": "🥋 Eden: 新しいメカニカルスキン" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Friday",
    "date": "Jan, 22",
    "image": "../../imagens/image-shared/markus-300px.webp",
    "alt": "Markus",
    "titles": { "en": "🦸 Markus’s Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Markus", "de": "🦸 Markus’ Aufstiegsabenteuer", "es": "🦸 Aventura de ascensión de Markus", "fr": "🦸 Aventure d’ascension de Markus", "ja": "🦸 マーカスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🔮Seer's Game", "pt": "🔮Jogo do Vidente", "de": "🔮Spiel des Sehers", "es": "🔮Juego del Vidente", "fr": "🔮Jeu du Voyant", "ja": "🔮予言者のゲーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/seers-game-hwde-en.html", "pt": "../../hero-wars-dominion-era/events/seers-game-hwde-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emeralds Sale x4", "pt": "💎Promoção de Esmeraldas x4", "de": "💎Smaragd-Angebot x4", "es": "💎Oferta de Esmeraldas x4", "fr": "💎Vente d'Émeraudes x4", "ja": "💎エメラルドセール x4" },
        "links": { "en": "#section5", "pt": "#section5", "de": "#section5", "es": "#section5", "fr": "#section5", "ja": "#section5" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Saturday",
    "date": "Jan, 23",
    "image": "../../imagens/image-shared/markus-300px.webp",
    "alt": "Markus",
    "titles": { "en": "🦸 Markus’s Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Markus", "de": "🦸 Markus’ Aufstiegsabenteuer", "es": "🦸 Aventura de ascensión de Markus", "fr": "🦸 Aventure d’ascension de Markus", "ja": "🦸 マーカスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🔮Seer's Game", "pt": "🔮Jogo do Vidente", "de": "🔮Spiel des Sehers", "es": "🔮Juego del Vidente", "fr": "🔮Jeu du Voyant", "ja": "🔮予言者のゲーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/seers-game-hwde-en.html", "pt": "../../hero-wars-dominion-era/events/seers-game-hwde-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Sunday",
    "date": "Jan, 24",
    "image": "../../imagens/image-shared/markus-300px.webp",
    "alt": "Markus",
    "titles": { "en": "🦸 Markus’s Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Markus", "de": "🦸 Markus’ Aufstiegsabenteuer", "es": "🦸 Aventura de ascensión de Markus", "fr": "🦸 Aventure d’ascension de Markus", "ja": "🦸 マーカスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "👗 Valdur & Echo: Primordial Skin — Full Unlock", "pt": "👗 Valdur & Echo: Skin Primordial — Desbloqueio completo", "de": "👗 Valdur & Echo: Urzeit-Skin — vollständig freigeschaltet", "es": "👗 Valdur & Echo: Aspecto primordial — desbloqueo completo", "fr": "👗 Valdur & Echo: Skin primordial — déblocage complet", "ja": "👗 Valdur & Echo: 原初スキン完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/titans/valdur-en.html", "pt": "../../hero-wars-dominion-era/titans/valdur-pt.html", "de": "../../hero-wars-dominion-era/titans/valdur-de.html", "es": "../../hero-wars-dominion-era/titans/valdur-es.html", "fr": "../../hero-wars-dominion-era/titans/valdur-fr.html", "ja": "../../hero-wars-dominion-era/titans/valdur-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    weekday: "WhatsApp & Discord",
    date: "",
    image: "",
    alt: "Alexandre Games WhatsApp Group",
    titles: { en: "🎁 Join our English WhatsApp group for Hero Wars Dominion Era tips and giveaways!", pt: "🎁 Entre no nosso grupo WhatsApp em Português para dicas de Hero Wars Dominion Era e sorteios!", es: "🎁 ¡Únete a nuestro grupo de WhatsApp en inglés para consejos de Hero Wars Dominion Era y sorteos!", de: "🎁 Trete unserer englischen WhatsApp-Gruppe für Hero Wars Dominion Era-Tipps und Gewinnspiele bei!", fr: "🎁 Rejoignez notre groupe WhatsApp en anglais pour des conseils et des giveaways sur Hero Wars Dominion Era !", ja: "🎁 英語のWhatsAppグループに参加して、ヒーローウォーズドミニオン時代のヒントやギブアウェイをゲット！" },
    links: { en: "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY", de: "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY", es: "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY", fr: "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY", pt: "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY", ja: "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY" },
    noStrip: true,
    extra: [
      {
        titles: { en: " ", pt: " ", de: " ", es: " ", fr: " ", ja: " " },
        labelOnly: true
      },
      {
        titles: { en: "💬Join Alexandre Games Discord", pt: "💬Entre no Discord Alexandre Games", de: "💬Tritt dem Alexandre Games Discord bei", es: "💬Únete al Discord de Alexandre Games", fr: "💬Rejoignez le Discord Alexandre Games", ja: "💬Alexandre Games Discordに参加しよう" },
        links: { en: "https://discord.gg/37BRnhBv6r", pt: "https://discord.gg/37BRnhBv6r", de: "https://discord.gg/37BRnhBv6r", es: "https://discord.gg/37BRnhBv6r", fr: "https://discord.gg/37BRnhBv6r", ja: "https://discord.gg/37BRnhBv6r" },
        noStrip: true
      }
    ]
  }
];
