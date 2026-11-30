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
  "en": "Pallant & Heroes Season — November 30–December 27, 2026",
  "pt": "Temporada de Pallant e dos Heróis — 30 de novembro a 27 de dezembro de 2026",
  "de": "Saison von Pallant und den Helden — 30. November bis 27. Dezember 2026",
  "es": "Temporada de Pallant y los Héroes — del 30 de noviembre al 27 de diciembre de 2026",
  "fr": "Saison de Pallant et des héros — du 30 novembre au 27 décembre 2026",
  "ja": "パラント＆ヒーローシーズン — 2026年11月30日〜12月27日"
};

const pallantGuide = {
  titles: {
    en: "📖 Pallant Guide",
    pt: "📖 Guia do Pallant",
    de: "📖 Pallant-Leitfaden",
    es: "📖 Guía de Pallant",
    fr: "📖 Guide de Pallant",
    ja: "📖 パラント攻略ガイド"
  },
  links: {
    en: "../../hero-wars-dominion-era/titans/pallant-en.html",
    pt: "../../hero-wars-dominion-era/titans/pallant-pt.html",
    de: "../../hero-wars-dominion-era/titans/pallant-de.html",
    es: "../../hero-wars-dominion-era/titans/pallant-es.html",
    fr: "../../hero-wars-dominion-era/titans/pallant-fr.html",
    ja: "../../hero-wars-dominion-era/titans/pallant-ja.html"
  },
  noStrip: true
};

window.CALENDAR_DATA = [
  {
    "weekday": "Monday",
    "date": "Nov, 30",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant",
    "titles": { "en": "🛡️ Pallant's Preorder", "pt": "🛡️ Pré-venda do Pallant", "de": "🛡️ Pallants Vorbestellung", "es": "🛡️ Reserva de Pallant", "fr": "🛡️ Précommande de Pallant", "ja": "🛡️ パラントの先行予約" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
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
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🏅 Champions Season begins", "pt": "🏅 Início da Temporada dos Campeões", "de": "🏅 Start der Champions-Saison", "es": "🏅 Comienza la Temporada de Campeones", "fr": "🏅 Début de la Saison des champions", "ja": "🏅 チャンピオンシーズン開始" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🏅 Titan Season begins", "pt": "🏅 Início da Temporada dos Titãs", "de": "🏅 Start der Titanensaison", "es": "🏅 Comienza la Temporada de Titanes", "fr": "🏅 Début de la Saison des titans", "ja": "🏅 タイタンシーズン開始" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🥋 Orm: New Mechanical Skin", "pt": "🥋 Orm: Nova Skin Mecânica", "de": "🥋 Orm: Neuer mechanischer Skin", "es": "🥋 Orm: Nuevo aspecto mecánico", "fr": "🥋 Orm : Nouveau skin mécanique", "ja": "🥋 オーム：新メカニカルスキン" },
        "links": { "en": "../../hero-wars-dominion-era/titans/orm-en.html", "pt": "../../hero-wars-dominion-era/titans/orm-pt.html", "de": "../../hero-wars-dominion-era/titans/orm-de.html", "es": "../../hero-wars-dominion-era/titans/orm-es.html", "fr": "../../hero-wars-dominion-era/titans/orm-fr.html", "ja": "../../hero-wars-dominion-era/titans/orm-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Tuesday",
    "date": "Dec, 01",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant",
    "titles": { "en": "🛡️ Pallant's Preorder", "pt": "🛡️ Pré-venda do Pallant", "de": "🛡️ Pallants Vorbestellung", "es": "🛡️ Reserva de Pallant", "fr": "🛡️ Précommande de Pallant", "ja": "🛡️ パラントの先行予約" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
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
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      },
      {
        "titles": { "en": "👗 Polaris: Autumn Skin — Full Unlock", "pt": "👗 Polaris: Skin de Outono — Desbloqueio Completo", "de": "👗 Polaris: Herbst-Skin — Vollständig freigeschaltet", "es": "👗 Polaris: Aspecto de otoño — Desbloqueo completo", "fr": "👗 Polaris : Skin d’automne — Déverrouillage complet", "ja": "👗 ポラリス：秋のスキン — 完全解放" },
        "labelOnly": true
      },
      {
        "titles": { "en": "👗 Somna: Solar Skin — Full Unlock", "pt": "👗 Somna: Skin Solar — Desbloqueio Completo", "de": "👗 Somna: Sonnen-Skin — Vollständig freigeschaltet", "es": "👗 Somna: Aspecto solar — Desbloqueo completo", "fr": "👗 Somna : Skin solaire — Déverrouillage complet", "ja": "👗 ソムナ：ソーラースキン — 完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/characters/somna-en.html", "pt": "../../hero-wars-dominion-era/characters/somna-pt.html", "de": "../../hero-wars-dominion-era/characters/somna-de.html", "es": "../../hero-wars-dominion-era/characters/somna-es.html", "fr": "../../hero-wars-dominion-era/characters/somna-fr.html", "ja": "../../hero-wars-dominion-era/characters/somna-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Wednesday",
    "date": "Dec, 02",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant",
    "titles": { "en": "🛡️ Pallant's Preorder", "pt": "🛡️ Pré-venda do Pallant", "de": "🛡️ Pallants Vorbestellung", "es": "🛡️ Reserva de Pallant", "fr": "🛡️ Précommande de Pallant", "ja": "🛡️ パラントの先行予約" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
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
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Thursday",
    "date": "Dec, 03",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant",
    "titles": { "en": "🛡️ Pallant's Preorder", "pt": "🛡️ Pré-venda do Pallant", "de": "🛡️ Pallants Vorbestellung", "es": "🛡️ Reserva de Pallant", "fr": "🛡️ Précommande de Pallant", "ja": "🛡️ パラントの先行予約" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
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
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Friday",
    "date": "Dec, 04",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant",
    "titles": { "en": "🛡️ Pallant's Preorder", "pt": "🛡️ Pré-venda do Pallant", "de": "🛡️ Pallants Vorbestellung", "es": "🛡️ Reserva de Pallant", "fr": "🛡️ Précommande de Pallant", "ja": "🛡️ パラントの先行予約" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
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
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      },
      {
        "titles": { "en": "💎Emeralds Sale x5", "pt": "💎Promoção de Esmeraldas x5", "de": "💎Smaragd-Angebot x5", "es": "💎Oferta de Esmeraldas x5", "fr": "💎Vente d'Émeraudes x5", "ja": "💎エメラルドセール x5" },
        "links": { "en": "#section5", "pt": "#section5", "de": "#section5", "es": "#section5", "fr": "#section5", "ja": "#section5" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Saturday",
    "date": "Dec, 05",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant",
    "titles": { "en": "🛡️ Pallant's Preorder", "pt": "🛡️ Pré-venda do Pallant", "de": "🛡️ Pallants Vorbestellung", "es": "🛡️ Reserva de Pallant", "fr": "🛡️ Précommande de Pallant", "ja": "🛡️ パラントの先行予約" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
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
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Sunday",
    "date": "Dec, 06",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant",
    "titles": { "en": "🛡️ Pallant's Preorder", "pt": "🛡️ Pré-venda do Pallant", "de": "🛡️ Pallants Vorbestellung", "es": "🛡️ Reserva de Pallant", "fr": "🛡️ Précommande de Pallant", "ja": "🛡️ パラントの先行予約" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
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
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Monday",
    "date": "Dec, 07",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Tuesday",
    "date": "Dec, 08",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💧Emerald Waterfalls", "pt": "💧Cachoeiras de Esmeralda", "de": "💧Smaragdwasserfälle", "es": "💧Cascadas de Esmeraldas", "fr": "💧Cascades d'Émeraudes", "ja": "💧エメラルドの滝" },
        "links": { "en": "#section2", "pt": "#section2", "de": "#section2", "es": "#section2", "fr": "#section2", "ja": "#section2" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Wednesday",
    "date": "Dec, 09",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💧Emerald Waterfalls", "pt": "💧Cachoeiras de Esmeralda", "de": "💧Smaragdwasserfälle", "es": "💧Cascadas de Esmeraldas", "fr": "💧Cascades d'Émeraudes", "ja": "💧エメラルドの滝" },
        "links": { "en": "#section2", "pt": "#section2", "de": "#section2", "es": "#section2", "fr": "#section2", "ja": "#section2" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Thursday",
    "date": "Dec, 10",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💧Emerald Waterfalls", "pt": "💧Cachoeiras de Esmeralda", "de": "💧Smaragdwasserfälle", "es": "💧Cascadas de Esmeraldas", "fr": "💧Cascades d'Émeraudes", "ja": "💧エメラルドの滝" },
        "links": { "en": "#section2", "pt": "#section2", "de": "#section2", "es": "#section2", "fr": "#section2", "ja": "#section2" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Friday",
    "date": "Dec, 11",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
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
        "titles": { "en": "💧Emerald Waterfalls", "pt": "💧Cachoeiras de Esmeralda", "de": "💧Smaragdwasserfälle", "es": "💧Cascadas de Esmeraldas", "fr": "💧Cascades d'Émeraudes", "ja": "💧エメラルドの滝" },
        "links": { "en": "#section2", "pt": "#section2", "de": "#section2", "es": "#section2", "fr": "#section2", "ja": "#section2" },
        "noStrip": true
      },
      {
        "titles": { "en": "🎁Secret Wealth", "pt": "🎁Riqueza Secreta", "de": "🎁Geheimer Reichtum", "es": "🎁Riqueza Secreta", "fr": "🎁Richesse Secrète", "ja": "🎁秘密の富" },
        "links": { "en": "#section3", "pt": "#section3", "de": "#section3", "es": "#section3", "fr": "#section3", "ja": "#section3" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      },
      {
        "titles": { "en": "💎Emeralds Sale x4", "pt": "💎Promoção de Esmeraldas x4", "de": "💎Smaragd-Angebot x4", "es": "💎Oferta de Esmeraldas x4", "fr": "💎Vente d'Émeraudes x4", "ja": "💎エメラルドセール x4" },
        "links": { "en": "#section5", "pt": "#section5", "de": "#section5", "es": "#section5", "fr": "#section5", "ja": "#section5" },
        "noStrip": true
      },
      {
        "titles": { "en": "🥋 Umbra & Caligo: New Primordial Skin", "pt": "🥋 Umbra e Caligo: Nova Skin Primordial", "de": "🥋 Umbra und Caligo: Neuer urzeitlicher Skin", "es": "🥋 Umbra y Caligo: Nuevo aspecto primordial", "fr": "🥋 Umbra et Caligo : Nouveau skin primordial", "ja": "🥋 アンブラとカリゴ：新原初のスキン" },
        "links": { "en": "../../hero-wars-dominion-era/titans/umbra-en.html", "pt": "../../hero-wars-dominion-era/titans/umbra-pt.html", "de": "../../hero-wars-dominion-era/titans/umbra-de.html", "es": "../../hero-wars-dominion-era/titans/umbra-es.html", "fr": "../../hero-wars-dominion-era/titans/umbra-fr.html", "ja": "../../hero-wars-dominion-era/titans/umbra-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Saturday",
    "date": "Dec, 12",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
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
        "titles": { "en": "🎁Secret Wealth", "pt": "🎁Riqueza Secreta", "de": "🎁Geheimer Reichtum", "es": "🎁Riqueza Secreta", "fr": "🎁Richesse Secrète", "ja": "🎁秘密の富" },
        "links": { "en": "#section3", "pt": "#section3", "de": "#section3", "es": "#section3", "fr": "#section3", "ja": "#section3" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Sunday",
    "date": "Dec, 13",
    "image": "../../hero-wars-dominion-era/images/events-special/winterfest-2025/winterfest-presents-tree-500px.webp",
    "alt": "Winter Festival",
    "titles": { "en": "❄️ Winter Festival", "pt": "❄️ Festival de Inverno", "de": "❄️ Winterfest", "es": "❄️ Festival de Invierno", "fr": "❄️ Festival d’hiver", "ja": "❄️ 冬祭り" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🔮Seer's Game", "pt": "🔮Jogo do Vidente", "de": "🔮Spiel des Sehers", "es": "🔮Juego del Vidente", "fr": "🔮Jeu du Voyant", "ja": "🔮予言者のゲーム" },
        "links": { "en": "../../hero-wars-dominion-era/events/seers-game-hwde-en.html", "pt": "../../hero-wars-dominion-era/events/seers-game-hwde-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Monday",
    "date": "Dec, 14",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant’s Adventure",
    "titles": { "en": "🛡️ Pallant's Adventure — Clash of Worlds", "pt": "🛡️ Aventura do Pallant — Confronto de Mundos", "de": "🛡️ Pallants Abenteuer — Kampf der Welten", "es": "🛡️ Aventura de Pallant — Choque de Mundos", "fr": "🛡️ Aventure de Pallant — Choc des Mondes", "ja": "🛡️ パラントの冒険 — 世界の衝突" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "✨ Veil Weaver", "pt": "✨ Tecelão do Véu", "de": "✨ Schleierweber", "es": "✨ Tejedor del Velo", "fr": "✨ Tisseur du Voile", "ja": "✨ ヴェールウィーバー" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🗺️Heroes' Area of Conquest", "pt": "🗺️Área de Conquista de Heróis", "de": "🗺️Eroberungsgebiet der Helden", "es": "🗺️Área de Conquista de Héroes", "fr": "🗺️Zone de Conquête des Héros", "ja": "🗺️英雄の征服エリア" },
        "links": { "en": "../../hero-wars-dominion-era/events/area-of-conquest-en.html", "pt": "../../hero-wars-dominion-era/events/area-of-conquest-pt.html", "de": "../../hero-wars-dominion-era/events/area-of-conquest-de.html", "es": "../../hero-wars-dominion-era/events/area-of-conquest-es.html", "fr": "../../hero-wars-dominion-era/events/area-of-conquest-fr.html", "ja": "../../hero-wars-dominion-era/events/area-of-conquest-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🥋 Pallant: New Primordial Skin", "pt": "🥋 Pallant: Nova Skin Primordial", "de": "🥋 Pallant: Neuer urzeitlicher Skin", "es": "🥋 Pallant: Nuevo aspecto primordial", "fr": "🥋 Pallant : Nouveau skin primordial", "ja": "🥋 パラント：新原初のスキン" },
        "links": Object.fromEntries(Object.entries(pallantGuide.links).map(([lang, url]) => [lang, url + "#skins"])),
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Tuesday",
    "date": "Dec, 15",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant’s Adventure",
    "titles": { "en": "🛡️ Pallant's Adventure — Clash of Worlds", "pt": "🛡️ Aventura do Pallant — Confronto de Mundos", "de": "🛡️ Pallants Abenteuer — Kampf der Welten", "es": "🛡️ Aventura de Pallant — Choque de Mundos", "fr": "🛡️ Aventure de Pallant — Choc des Mondes", "ja": "🛡️ パラントの冒険 — 世界の衝突" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "✨ Veil Weaver", "pt": "✨ Tecelão do Véu", "de": "✨ Schleierweber", "es": "✨ Tejedor del Velo", "fr": "✨ Tisseur du Voile", "ja": "✨ ヴェールウィーバー" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🗺️Heroes' Area of Conquest", "pt": "🗺️Área de Conquista de Heróis", "de": "🗺️Eroberungsgebiet der Helden", "es": "🗺️Área de Conquista de Héroes", "fr": "🗺️Zone de Conquête des Héros", "ja": "🗺️英雄の征服エリア" },
        "links": { "en": "../../hero-wars-dominion-era/events/area-of-conquest-en.html", "pt": "../../hero-wars-dominion-era/events/area-of-conquest-pt.html", "de": "../../hero-wars-dominion-era/events/area-of-conquest-de.html", "es": "../../hero-wars-dominion-era/events/area-of-conquest-es.html", "fr": "../../hero-wars-dominion-era/events/area-of-conquest-fr.html", "ja": "../../hero-wars-dominion-era/events/area-of-conquest-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Wednesday",
    "date": "Dec, 16",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant’s Adventure",
    "titles": { "en": "🛡️ Pallant's Adventure — Clash of Worlds", "pt": "🛡️ Aventura do Pallant — Confronto de Mundos", "de": "🛡️ Pallants Abenteuer — Kampf der Welten", "es": "🛡️ Aventura de Pallant — Choque de Mundos", "fr": "🛡️ Aventure de Pallant — Choc des Mondes", "ja": "🛡️ パラントの冒険 — 世界の衝突" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "✨ Veil Weaver", "pt": "✨ Tecelão do Véu", "de": "✨ Schleierweber", "es": "✨ Tejedor del Velo", "fr": "✨ Tisseur du Voile", "ja": "✨ ヴェールウィーバー" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🗺️Heroes' Area of Conquest", "pt": "🗺️Área de Conquista de Heróis", "de": "🗺️Eroberungsgebiet der Helden", "es": "🗺️Área de Conquista de Héroes", "fr": "🗺️Zone de Conquête des Héros", "ja": "🗺️英雄の征服エリア" },
        "links": { "en": "../../hero-wars-dominion-era/events/area-of-conquest-en.html", "pt": "../../hero-wars-dominion-era/events/area-of-conquest-pt.html", "de": "../../hero-wars-dominion-era/events/area-of-conquest-de.html", "es": "../../hero-wars-dominion-era/events/area-of-conquest-es.html", "fr": "../../hero-wars-dominion-era/events/area-of-conquest-fr.html", "ja": "../../hero-wars-dominion-era/events/area-of-conquest-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Thursday",
    "date": "Dec, 17",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant’s Adventure",
    "titles": { "en": "🛡️ Pallant's Adventure — Clash of Worlds", "pt": "🛡️ Aventura do Pallant — Confronto de Mundos", "de": "🛡️ Pallants Abenteuer — Kampf der Welten", "es": "🛡️ Aventura de Pallant — Choque de Mundos", "fr": "🛡️ Aventure de Pallant — Choc des Mondes", "ja": "🛡️ パラントの冒険 — 世界の衝突" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "✨ Veil Weaver", "pt": "✨ Tecelão do Véu", "de": "✨ Schleierweber", "es": "✨ Tejedor del Velo", "fr": "✨ Tisseur du Voile", "ja": "✨ ヴェールウィーバー" },
        "labelOnly": true
      },
      {
        "titles": { "en": "🗺️Heroes' Area of Conquest", "pt": "🗺️Área de Conquista de Heróis", "de": "🗺️Eroberungsgebiet der Helden", "es": "🗺️Área de Conquista de Héroes", "fr": "🗺️Zone de Conquête des Héros", "ja": "🗺️英雄の征服エリア" },
        "links": { "en": "../../hero-wars-dominion-era/events/area-of-conquest-en.html", "pt": "../../hero-wars-dominion-era/events/area-of-conquest-pt.html", "de": "../../hero-wars-dominion-era/events/area-of-conquest-de.html", "es": "../../hero-wars-dominion-era/events/area-of-conquest-es.html", "fr": "../../hero-wars-dominion-era/events/area-of-conquest-fr.html", "ja": "../../hero-wars-dominion-era/events/area-of-conquest-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      },
      {
        "titles": { "en": "👗 Asherona & Pyro: Champion Skin — Full Unlock", "pt": "👗 Asherona e Pyro: Skin de Campeã — Desbloqueio Completo", "de": "👗 Asherona und Pyro: Champion-Skin — Vollständig freigeschaltet", "es": "👗 Asherona y Pyro: Aspecto de campeona — Desbloqueo completo", "fr": "👗 Asherona et Pyro : Skin de championne — Déverrouillage complet", "ja": "👗 アシェロナとパイロ：チャンピオンスキン — 完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/titans/asherona-and-pyro-en.html", "pt": "../../hero-wars-dominion-era/titans/asherona-and-pyro-pt.html", "de": "../../hero-wars-dominion-era/titans/asherona-and-pyro-de.html", "es": "../../hero-wars-dominion-era/titans/asherona-and-pyro-es.html", "fr": "../../hero-wars-dominion-era/titans/asherona-and-pyro-fr.html", "ja": "../../hero-wars-dominion-era/titans/asherona-and-pyro-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Friday",
    "date": "Dec, 18",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant’s Adventure",
    "titles": { "en": "🛡️ Pallant's Adventure — Clash of Worlds", "pt": "🛡️ Aventura do Pallant — Confronto de Mundos", "de": "🛡️ Pallants Abenteuer — Kampf der Welten", "es": "🛡️ Aventura de Pallant — Choque de Mundos", "fr": "🛡️ Aventure de Pallant — Choc des Mondes", "ja": "🛡️ パラントの冒険 — 世界の衝突" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "✨ Veil Weaver", "pt": "✨ Tecelão do Véu", "de": "✨ Schleierweber", "es": "✨ Tejedor del Velo", "fr": "✨ Tisseur du Voile", "ja": "✨ ヴェールウィーバー" },
        "labelOnly": true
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
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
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
    "date": "Dec, 19",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant’s Adventure",
    "titles": { "en": "🛡️ Pallant's Adventure — Clash of Worlds", "pt": "🛡️ Aventura do Pallant — Confronto de Mundos", "de": "🛡️ Pallants Abenteuer — Kampf der Welten", "es": "🛡️ Aventura de Pallant — Choque de Mundos", "fr": "🛡️ Aventure de Pallant — Choc des Mondes", "ja": "🛡️ パラントの冒険 — 世界の衝突" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
      {
        "titles": { "en": "🏆Tournament of Titan Power", "pt": "🏆Torneio de Poder dos Titãs", "de": "🏆Titanenkraft-Turnier", "es": "🏆Torneo de Poder de Titanes", "fr": "🏆Tournoi de Puissance des Titans", "ja": "🏆タイタンパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-en.html", "pt": "../../hero-wars-dominion-era/events/the-tournament-of-titan-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "✨ Veil Weaver", "pt": "✨ Tecelão do Véu", "de": "✨ Schleierweber", "es": "✨ Tejedor del Velo", "fr": "✨ Tisseur du Voile", "ja": "✨ ヴェールウィーバー" },
        "labelOnly": true
      },
      {
        "titles": { "en": "⚔️ Heroes' Cosmic Battle", "pt": "⚔️ Batalha Cósmica dos Heróis", "de": "⚔️ Kosmischer Kampf der Helden", "es": "⚔️ Batalla Cósmica de Héroes", "fr": "⚔️ Bataille Cosmique des Héros", "ja": "⚔️ ヒーローの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/hero-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/hero-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/hero-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/hero-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/hero-cosmic-battle-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Sunday",
    "date": "Dec, 20",
    "image": "../../imagens/image-shared/pallant-300px.webp",
    "alt": "Pallant’s Adventure",
    "titles": { "en": "🛡️ Pallant's Adventure — Clash of Worlds", "pt": "🛡️ Aventura do Pallant — Confronto de Mundos", "de": "🛡️ Pallants Abenteuer — Kampf der Welten", "es": "🛡️ Aventura de Pallant — Choque de Mundos", "fr": "🛡️ Aventure de Pallant — Choc des Mondes", "ja": "🛡️ パラントの冒険 — 世界の衝突" },
    "labelOnly": true,
    "extra": [
      pallantGuide,
      {
        "titles": { "en": "✨ Veil Weaver", "pt": "✨ Tecelão do Véu", "de": "✨ Schleierweber", "es": "✨ Tejedor del Velo", "fr": "✨ Tisseur du Voile", "ja": "✨ ヴェールウィーバー" },
        "labelOnly": true
      },
      {
        "titles": { "en": "⚔️ Heroes' Cosmic Battle", "pt": "⚔️ Batalha Cósmica dos Heróis", "de": "⚔️ Kosmischer Kampf der Helden", "es": "⚔️ Batalla Cósmica de Héroes", "fr": "⚔️ Bataille Cosmique des Héros", "ja": "⚔️ ヒーローの宇宙戦" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-cosmic-battle-en.html", "pt": "../../hero-wars-dominion-era/events/hero-cosmic-battle-pt.html", "de": "../../hero-wars-dominion-era/events/hero-cosmic-battle-de.html", "es": "../../hero-wars-dominion-era/events/hero-cosmic-battle-es.html", "fr": "../../hero-wars-dominion-era/events/hero-cosmic-battle-fr.html", "ja": "../../hero-wars-dominion-era/events/hero-cosmic-battle-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Monday",
    "date": "Dec, 21",
    "image": "../../hero-wars-dominion-era/images/hero/faceless/faceless.webp",
    "alt": "Faceless",
    "titles": { "en": "🦸 Faceless Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Sem Rosto", "de": "🦸 Aufstiegsabenteuer des Gesichtslosen", "es": "🦸 Aventura de ascensión de Sin Rostro", "fr": "🦸 Aventure d’ascension de Sans-Visage", "ja": "🦸 フェイスレスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🛍️ Adventure Shop", "pt": "🛍️ Loja da Aventura", "de": "🛍️ Abenteuershop", "es": "🛍️ Tienda de la Aventura", "fr": "🛍️ Boutique de l’aventure", "ja": "🛍️ アドベンチャーショップ" },
        "labelOnly": true
      }
    ]
  },
  {
    "weekday": "Tuesday",
    "date": "Dec, 22",
    "image": "../../hero-wars-dominion-era/images/hero/faceless/faceless.webp",
    "alt": "Faceless",
    "titles": { "en": "🦸 Faceless Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Sem Rosto", "de": "🦸 Aufstiegsabenteuer des Gesichtslosen", "es": "🦸 Aventura de ascensión de Sin Rostro", "fr": "🦸 Aventure d’ascension de Sans-Visage", "ja": "🦸 フェイスレスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Wednesday",
    "date": "Dec, 23",
    "image": "../../hero-wars-dominion-era/images/hero/faceless/faceless.webp",
    "alt": "Faceless",
    "titles": { "en": "🦸 Faceless Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Sem Rosto", "de": "🦸 Aufstiegsabenteuer des Gesichtslosen", "es": "🦸 Aventura de ascensión de Sin Rostro", "fr": "🦸 Aventure d’ascension de Sans-Visage", "ja": "🦸 フェイスレスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "🏆Tournament of Hero Power", "pt": "🏆Torneio de Poder do Herói", "de": "🏆Helden-Kraftturnier", "es": "🏆Torneo de Poder del Héroe", "fr": "🏆Tournoi de Puissance des Héros", "ja": "🏆ヒーローパワートーナメント" },
        "links": { "en": "../../hero-wars-dominion-era/events/hero-tournament-of-power-en.html", "pt": "../../hero-wars-dominion-era/events/hero-tournament-of-power-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Thursday",
    "date": "Dec, 24",
    "image": "../../hero-wars-dominion-era/images/hero/faceless/faceless.webp",
    "alt": "Faceless",
    "titles": { "en": "🦸 Faceless Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Sem Rosto", "de": "🦸 Aufstiegsabenteuer des Gesichtslosen", "es": "🦸 Aventura de ascensión de Sin Rostro", "fr": "🦸 Aventure d’ascension de Sans-Visage", "ja": "🦸 フェイスレスのアセンションアドベンチャー" },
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
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      },
      {
        "titles": { "en": "🥋 Adam: New Winter Skin", "pt": "🥋 Adam: Nova Skin de Inverno", "de": "🥋 Adam: Neuer Winter-Skin", "es": "🥋 Adam: Nuevo aspecto de invierno", "fr": "🥋 Adam : Nouveau skin d’hiver", "ja": "🥋 アダム：新ウィンタースキン" },
        "links": { "en": "../../hero-wars-dominion-era/characters/adam-en.html", "pt": "../../hero-wars-dominion-era/characters/adam-pt.html", "de": "../../hero-wars-dominion-era/characters/adam-de.html", "es": "../../hero-wars-dominion-era/characters/adam-es.html", "fr": "../../hero-wars-dominion-era/characters/adam-fr.html", "ja": "../../hero-wars-dominion-era/characters/adam-ja.html" },
        "noStrip": true
      },
      {
        "titles": { "en": "👗 Alecto: Primordial Skin — Full Unlock", "pt": "👗 Alecto: Skin Primordial — Desbloqueio Completo", "de": "👗 Alecto: Urzeitlicher Skin — Vollständig freigeschaltet", "es": "👗 Alecto: Aspecto primordial — Desbloqueo completo", "fr": "👗 Alecto : Skin primordial — Déverrouillage complet", "ja": "👗 アレクト：原初のスキン — 完全解放" },
        "links": { "en": "../../hero-wars-dominion-era/titans/alecto-en.html", "pt": "../../hero-wars-dominion-era/titans/alecto-pt.html", "de": "../../hero-wars-dominion-era/titans/alecto-de.html", "es": "../../hero-wars-dominion-era/titans/alecto-es.html", "fr": "../../hero-wars-dominion-era/titans/alecto-fr.html", "ja": "../../hero-wars-dominion-era/titans/alecto-ja.html" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Friday",
    "date": "Dec, 25",
    "image": "../../hero-wars-dominion-era/images/hero/faceless/faceless.webp",
    "alt": "Faceless",
    "titles": { "en": "🦸 Faceless Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Sem Rosto", "de": "🦸 Aufstiegsabenteuer des Gesichtslosen", "es": "🦸 Aventura de ascensión de Sin Rostro", "fr": "🦸 Aventure d’ascension de Sans-Visage", "ja": "🦸 フェイスレスのアセンションアドベンチャー" },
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
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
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
    "date": "Dec, 26",
    "image": "../../hero-wars-dominion-era/images/hero/faceless/faceless.webp",
    "alt": "Faceless",
    "titles": { "en": "🦸 Faceless Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Sem Rosto", "de": "🦸 Aufstiegsabenteuer des Gesichtslosen", "es": "🦸 Aventura de ascensión de Sin Rostro", "fr": "🦸 Aventure d’ascension de Sans-Visage", "ja": "🦸 フェイスレスのアセンションアドベンチャー" },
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
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
        "noStrip": true
      }
    ]
  },
  {
    "weekday": "Sunday",
    "date": "Dec, 27",
    "image": "../../hero-wars-dominion-era/images/hero/faceless/faceless.webp",
    "alt": "Faceless",
    "titles": { "en": "🦸 Faceless Ascension Adventure", "pt": "🦸 Aventura de Ascensão do Sem Rosto", "de": "🦸 Aufstiegsabenteuer des Gesichtslosen", "es": "🦸 Aventura de ascensión de Sin Rostro", "fr": "🦸 Aventure d’ascension de Sans-Visage", "ja": "🦸 フェイスレスのアセンションアドベンチャー" },
    "labelOnly": true,
    "extra": [
      {
        "titles": { "en": "💎Emerald City", "pt": "💎Cidade Esmeralda", "de": "💎Smaragdstadt", "es": "💎Ciudad Esmeralda", "fr": "💎Ville d'Émeraude", "ja": "💎エメラルドシティ" },
        "links": { "en": "../../hero-wars-dominion-era/events/emerald-city-en.html", "pt": "../../hero-wars-dominion-era/events/emerald-city-pt.html", "de": "", "es": "", "fr": "", "ja": "" },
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
