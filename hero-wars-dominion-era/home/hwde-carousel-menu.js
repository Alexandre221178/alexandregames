(function(){
  // Carousel multi-language injector  npm run update-hwde-hwde 
  const slides = [
    {
      link: "../../hero-wars-dominion-era/characters/drayne-hwde-en.html",
      src500: "../../hero-wars-dominion-era/images/hero/drayne/drayne-500px.webp",
      src400: "../../hero-wars-dominion-era/images/hero/drayne/drayne-400px.webp",
      alt: "Drayne for Hero Wars: Dominion Era",
      title: "Drayne for Hero Wars: Dominion Era.",
      strong: "Guide: Drayne - Hero Wars: Dominion Era",
      updated: "Updated: December, 2026."
    },
    {
      link: "../../hero-wars-dominion-era/characters/faceless-hwde-en.html",
      src500: "../../hero-wars-dominion-era/images/hero/faceless/faceless-500px.webp",
      src400: "../../hero-wars-dominion-era/images/hero/faceless/faceless-400px.webp",
      alt: "Faceless for Hero Wars: Dominion Era",
      title: "Faceless for Hero Wars: Dominion Era.",
      strong: "Guide: Faceless - Hero Wars: Dominion Era",
      updated: "Updated: December, 2026."
    },
    {
  link: "../../hero-wars-dominion-era/titans/pallant-en.html",
  src500: "../../hero-wars-dominion-era/images/titans-hwde/pallant/pallant-500px.webp",
  src400: "../../hero-wars-dominion-era/images/titans-hwde/pallant/pallant-400px.webp",
  alt: "Pallant for Hero Wars: Dominion Era",
  title: "Pallant for Hero Wars: Dominion Era.",
  strong: "Guide: Pallant - Hero Wars: Dominion Era",
  updated: "Updated: November, 2026."
},
{
      link: "../../hero-wars-dominion-era/pet/garnet-en.html",
      src500: "../../hero-wars-dominion-era/images/pets/garnet/garnet-wallpaper-500px.webp",
      src400: "../../hero-wars-dominion-era/images/pets/garnet/garnet-wallpaper-400px.webp",
      alt: "Garnet for Hero Wars: Dominion Era",
      title: "Garnet for Hero Wars: Dominion Era.",
      strong: "Guide(NEW PET): Garnet - Hero Wars: Dominion Era",
      updated: "Updated: September, 2026."
    },

     
    {
      link: "../../hero-wars-dominion-era/characters/wodryn-en.html",
      src500: "../../hero-wars-dominion-era/images/hero/wodryn/wodryn-500px.webp",
      src400: "../../hero-wars-dominion-era/images/hero/wodryn/wodryn-400px.webp",
      alt: "Wodryn for Hero Wars: Dominion Era",
      title: "Wodryn for Hero Wars: Dominion Era.",
      strong: "Guide: Wodryn - Hero Wars: Dominion Era",
      updated: "Updated: November, 2026."
    },
   
    {
      link: "../../hero-wars-dominion-era/events-special-hwde/unleashing-power-new-hero-en.html",
      src500: "../../hero-wars-dominion-era/images/events-special/unleashing-power-new-hero/unleashing-power-new-hero-500px.webp",
      src400: "../../hero-wars-dominion-era/images/events-special/unleashing-power-new-hero/unleashing-power-new-hero-400px.webp",
      alt: "Unleashing Power: New Hero for Hero Wars: Dominion Era",
      title: "Unleashing Power: New Hero for Hero Wars: Dominion Era.",
      strong: "Guide: Wordryn - Unleashing Power: New Hero - Hero Wars: Dominion Era",
      updated: "Updated: November, 2026."
    },
    {
      link: "../../hero-wars-dominion-era/events-special-hwde/unleashing-power-ascension-en.html",
      src500: "../../hero-wars-dominion-era/images/events-special/unleashing-power-ascension/unleashing-power-ascension-500px.webp",
      src400: "../../hero-wars-dominion-era/images/events-special/unleashing-power-ascension/unleashing-power-ascension-400px.webp",
      alt: "Unleashing Power: Ascension for Hero Wars: Dominion Era",
      title: "Unleashing Power: Ascension for Hero Wars: Dominion Era.",
      strong: "Guide: K'arkh - Unleashing Power: Ascension - Hero Wars: Dominion Era",
      updated: "Updated: November, 2026."
    },

    {
      link: "../../hero-wars-dominion-era/characters/eva-en.html",
      src500: "../../hero-wars-dominion-era/images/hero/eva/eva-500px.webp",
      src400: "../../hero-wars-dominion-era/images/hero/eva/eva-400px.webp",
      alt: "Eva for Hero Wars: Dominion Era",
      title: "Eva for Hero Wars: Dominion Era.",
      strong: "Guide: Eva - Hero Wars: Dominion Era",
      updated: "Updated: November, 2026."
    },
    {
      link: "../../hero-wars-dominion-era/characters/karkh-en.html",
      src500: "../../hero-wars-dominion-era/images/hero/karkh/karkh-500px.webp",
      src400: "../../hero-wars-dominion-era/images/hero/karkh/karkh-400px.webp",
      alt: "K'arkh for Hero Wars: Dominion Era",
      title: "K'arkh for Hero Wars: Dominion Era.",
      strong: "Guide: K'arkh - Hero Wars: Dominion Era",
      updated: "Updated: November, 2026."
    },
        
    {
      link: "../../hero-wars-dominion-era/guide/mysterious-island-en.html",
      src500: "../../hero-wars-dominion-era/images/guides/mysterious-island/mysterious-island-500px.webp",
      src400: "../../hero-wars-dominion-era/images/guides/mysterious-island/mysterious-island-400px.webp",
      alt: "Mysterious Island - How to Get a War Flag?",
      title: "Mysterious Island for Hero Wars: Dominion Era.",
      strong: "Mysterious Island - How to Get a War Flag?",
      updated: "Updated: Monthly."
    },
    
    
    
    
    
    {
      link: "../../hero-wars-dominion-era/menu/calendar-hwde-en.html",
      src500: "../../hero-wars-dominion-era/images/events/calendar/calendar-hwde-500px.webp",
      src400: "../../hero-wars-dominion-era/images/events/calendar/calendar-hwde-400px.webp",
      alt: "Calendar for Hero Wars: Dominion Era",
      title: "Calendar for Hero Wars: Dominion Era.",
      strong: "Calendar - Hero Wars: Dominion Era",
      updated: "Updated: Monthly."
    },
    
     
   
    {
      link: "../../hero-wars-dominion-era/characters/adam-en.html",
      src500: "../../hero-wars-dominion-era/images/hero/adam/adam-500px.webp",
      src400: "../../hero-wars-dominion-era/images/hero/adam/adam-400px.webp",
      alt: "Adam for Hero Wars: Dominion Era",
      title: "Adam for Hero Wars: Dominion Era.",
      strong: "Guide: New Hero Adam - Hero Wars: Dominion Era",
      updated: "Updated: September, 2026."
    },
    


    {
      link: "../../hero-wars-dominion-era/guide/how-to-defeat-seymour-en.html",
      src500: "../../hero-wars-dominion-era/images/guides/how-to-defeat-seymour/how-to-defeat-seymour-500px.webp",
      src400: "../../hero-wars-dominion-era/images/guides/how-to-defeat-seymour/how-to-defeat-seymour-400px.webp",
      alt: "How to Defeat Seymour for Hero Wars: Dominion Era",
      title: "How to Defeat Seymour for Hero Wars: Dominion Era.",
      strong: "Guide: How to Defeat Seymour - Hero Wars: Dominion Era",
      updated: "Updated: June, 2026."
    },
        
     {
      link: "../../hero-wars-dominion-era/guide/totem-fusion-skills-en.html",
      src500: "../../hero-wars-dominion-era/images/guides/totem-fusion/totem-fusion-skills-500px.webp",
      src400: "../../hero-wars-dominion-era/images/guides/totem-fusion/totem-fusion-skills-400px.webp",
      alt: "Totem Fusion Skills Tier List for Hero Wars: Dominion Era",
      title: "Totem Fusion Skills for Hero Wars: Dominion Era.",
      strong: "Guide(Tier List): Totem Fusion Skills - Hero Wars: Dominion Era",
      updated: "Updated: June, 2026."
    },

    {
      link: "../../hero-wars-dominion-era/guide/meta-teams-and-combos-hwde-en.html",
      src500: "../../hero-wars-dominion-era/images/guides/meta-teams-and-combos-hwde/meta-teams-and-combos-hwde-500px.webp",
      src400: "../../hero-wars-dominion-era/images/guides/meta-teams-and-combos-hwde/meta-teams-and-combos-hwde-400px.webp",
      alt: "Best Meta Teams and Combos - Hero Wars: Dominion Era 2026",
      title: "Best Meta Teams and Combos - Hero Wars: Dominion Era 2026",
      strong: "Best Meta Teams and Combos - Hero Wars: Dominion Era 2026",
      updated: "Updated: March, 2026."
    },
    
    {
      link: "../../hero-wars-dominion-era/ag-daily-gifts-hwde/gifts-hwde-en.html",
      src500: "../../hero-wars-dominion-era/images/daily-gifts-hwde/daily-gifts-hwde-500px.webp",
      src400: "../../hero-wars-dominion-era/images/daily-gifts-hwde/daily-gifts-hwde-400px.webp",
      alt: "Daily Gifts for Hero Wars: Dominion Era",
      title: "Daily Gifts for Hero Wars: Dominion Era.",
      strong: "Daily Gifts - Hero Wars: Dominion Era(Web/Facebook)",
      updated: "Updated: Daily."
    },
   
           
    
       
    
    
    
  ];

  /* - Eventos Especiais(traducoes esta abaixo):
{
  link: "../../hero-wars-dominion-era/titans/valdur-en.html",
  src500: "../../hero-wars-dominion-era/images/titans-hwde/valdur/valdur-500px.webp",
  src400: "../../hero-wars-dominion-era/images/titans-hwde/valdur/valdur-400px.webp",
  alt: "Valdur for Hero Wars: Dominion Era",
  title: "Valdur for Hero Wars: Dominion Era.",
  strong: "Guide: Valdur - Hero Wars: Dominion Era",
  updated: "Updated: August, 2026."
},

    {
  link: "../../hero-wars-dominion-era/titans/alecto-en.html",
  src500: "../../hero-wars-dominion-era/images/titans-hwde/alecto/alecto-500px.webp",
  src400: "../../hero-wars-dominion-era/images/titans-hwde/alecto/alecto-400px.webp",
  alt: "Alecto for Hero Wars: Dominion Era",
  title: "Alecto for Hero Wars: Dominion Era.",
  strong: "Guide: Alecto - Hero Wars: Dominion Era",
  updated: "Updated: August, 2026."
},
{
      link: "../../hero-wars-dominion-era/characters/astrid-and-lucas-en.html",
      src500: "../../hero-wars-dominion-era/images/hero/astrid-and-lucas/astrid-and-lucas-500px.webp",
      src400: "../../hero-wars-dominion-era/images/hero/astrid-and-lucas/astrid-and-lucas-400px.webp",
      alt: "Astrid and Lucas for Hero Wars: Dominion Era",
      title: "Astrid and Lucas for Hero Wars: Dominion Era.",
      strong: "Guide: Astrid and Lucas - Hero Wars: Dominion Era",
      updated: "Updated: September, 2026."
    },

 {
      link: "../../hero-wars-dominion-era/events-special-hwde/mead-festival-missions-en.html",
      src500: "../../hero-wars-dominion-era/images/events-special/mead-festival-missions/mead-festival-missions-500px.webp",
      src400: "../../hero-wars-dominion-era/images/events-special/mead-festival-missions/mead-festival-missions-400px.webp",
      alt: "Mead Festival Missions for Hero Wars: Dominion Era",
      title: "Mead Festival Missions for Hero Wars: Dominion Era.",
      strong: "Guide: Mead Festival Missions - Hero Wars: Dominion Era",
      updated: "Updated: November, 2026."
    },


 {
      link: "../../hero-wars-dominion-era/events/heroes-awakening-event-en.html",
      src500: "../../hero-wars-dominion-era/images/events/heroes-awakening-event-guide/heroes-awakening-event-guide-500px.webp",
      src400: "../../hero-wars-dominion-era/images/events/heroes-awakening-event-guide/heroes-awakening-event-guide-400px.webp",
      alt: "Astrid Event Awakening Guide and Rewards F2P to 6★",
      title: "Astrid Event Awakening Guide and Rewards F2P to 6★",
      strong: "Guide: Astrid & Lucas Event - Rewards F2P to 6★",
      updated: "Updated: September, 2026."
    },

  {
      link: "/hero-wars-dominion-era/events-special-hwde/alecto-event-missions-en.html",
      src500: "/hero-wars-dominion-era/images/events-special/alecto-event/alecto-event-missions-500px.webp",
      src400: "/hero-wars-dominion-era/images/events-special/alecto-event/alecto-event-missions-400px.webp",
      alt: "Alecto - Heroes Awakening Event (Missions) for Hero Wars: Dominion Era",
      title: "Alecto - Heroes Awakening Event (Missions) for Hero Wars: Dominion Era.",
      strong: "Guide: Alecto Event (Missions) - Hero Wars: Dominion Era",
      updated: "Updated: August, 2026."
    },
  
    {
      link: "../../hero-wars-dominion-era/characters/yasmine-en.html",
      src500: "../../hero-wars-dominion-era/images/hero/yasmine/yasmine-500px.webp",
      src400: "../../hero-wars-dominion-era/images/hero/yasmine/yasmine-400px.webp",
      alt: "Yasmine for Hero Wars: Dominion Era",
      title: "Yasmine for Hero Wars: Dominion Era.",
      strong: "Guide(NEW SKIN): Yasmine - Hero Wars: Dominion Era",
      updated: "Updated: September, 2026."
    },

  
  */

  const translations = {
    ru: {updatedPrefix: 'Обновлено:', map: {
      'Guide':'Руководство',
      'Daily Gifts':'Ежедневные подарки',
      'Calendar':'Календарь',
      'Mysterious Island':'Таинственный остров',
      'How to Get a War Flag?':'Как получить боевое знамя?',
      'Best Meta Teams and Combos':'Лучшие команды и сочетания',
      'How to Defeat Seymour':'Как победить Сеймура',
      'New Hero':'Новый герой',
      'NEW PET':'Новый питомец',
      'NEW SKIN':'Новый облик',
      'Unleashing Power':'Пробуждение силы',
      'Ascension':'Вознесение',
      'Tier List':'Рейтинг',
      'Totem Fusion Skills':'Навыки слияния тотемов',
      'Mead Festival Missions':'Задания фестиваля мёда',
      'Event':'Событие',
      'Missions':'Задания',
      'Rewards F2P to 6★':'Награды F2P до 6★',
      'Heroes Awakening':'Пробуждение героев',
      'Awakening':'Пробуждение',
      'and':'и',
      'for Hero Wars':'– Hero Wars'
    }},
    ko: {updatedPrefix: '업데이트:', map: {
      'Guide':'가이드',
      'Daily Gifts':'일일 선물',
      'Calendar':'달력',
      'Mysterious Island':'신비한 섬',
      'How to Get a War Flag?':'전쟁 깃발 획득 방법',
      'Best Meta Teams and Combos':'추천 팀과 조합',
      'How to Defeat Seymour':'시모어 공략',
      'New Hero':'신규 히어로',
      'NEW PET':'신규 펫',
      'NEW SKIN':'신규 스킨',
      'Unleashing Power':'힘의 해방',
      'Ascension':'승천',
      'Tier List':'등급표',
      'Totem Fusion Skills':'토템 융합 스킬',
      'Mead Festival Missions':'벌꿀 축제 임무',
      'Event':'이벤트',
      'Missions':'임무',
      'Rewards F2P to 6★':'무과금 6★ 보상',
      'Heroes Awakening':'히어로 각성',
      'Awakening':'각성',
      'and':'및',
      'for Hero Wars':'– Hero Wars'
    }},
    pl: {updatedPrefix: 'Aktualizacja:', map: {
      'Guide':'Poradnik',
      'Daily Gifts':'Codzienne prezenty',
      'Calendar':'Kalendarz',
      'Mysterious Island':'Tajemnicza wyspa',
      'How to Get a War Flag?':'Jak zdobyć sztandar wojenny?',
      'Best Meta Teams and Combos':'Najlepsze drużyny i kombinacje',
      'How to Defeat Seymour':'Jak pokonać Seymoura',
      'New Hero':'Nowy bohater',
      'NEW PET':'Nowy chowaniec',
      'NEW SKIN':'Nowa skórka',
      'Unleashing Power':'Uwolnienie mocy',
      'Ascension':'Wzniesienie',
      'Tier List':'Ranking',
      'Totem Fusion Skills':'Umiejętności fuzji totemów',
      'Mead Festival Missions':'Misje festiwalu miodu',
      'Event':'Wydarzenie',
      'Missions':'Misje',
      'Rewards F2P to 6★':'Nagrody F2P do 6★',
      'Heroes Awakening':'Przebudzenie bohaterów',
      'Awakening':'Przebudzenie',
      'and':'i',
      'for Hero Wars':'– Hero Wars'
    }},
    en: {updatedPrefix: 'Updated:', map: {}},
    pt: {updatedPrefix: 'Atualizado:', map: {'Guide':'Guia','Best Teams':'Melhores Equipes','Stay updated':'Fique atualizado','Redeem your Daily Gifts':'Resgate seus Presentes Diários','Event':'Evento',
      'Best Meta Teams and Combos':'Melhores Times e Combos', 'New Hero':'Novo Herói', 'for':'para','How to Get a War Flag?':'Como Conseguir uma Bandeira de Guerra?',
      'Mushy and Shroom':'Cogu e Mélio', 'Monthly':'Mensal', 'Calendar':'Calendário',
      'Mushy & Shroom':'Cogu e Mélio', 'New':'Nova',
      'Updated':'Atualizado', 'Missions':'Missões', 'Tips':'Dicas', 
    }},
    es: {updatedPrefix: 'Actualizado:', map: {'Guide':'Guía','Best Teams':'Mejores Equipos','Stay updated':'Mantente al día','Redeem your Daily Gifts':'Canjea tus Regalos Diarios','Event':'Evento',
      'Best Meta Teams and Combos':'Mejores Equipos y Combos', 'for':'para', 'How to Get a War Flag?':'¿Cómo obtener una Bandeira de Guerra?',
      'New Hero':'Nuevo Héroe', 'Monthly':'Mensual', 'Calendar':'Calendario',
      'Mushy and Shroom':'Mushy y Shroom',
      'Mushy & Shroom':'Mushy y Shroom', 'New':'Nuevo',
      'Updated':'Actualizado', 'Missions':'Misiones', 'Tips':'Consejos',
    }},
    fr: {updatedPrefix: 'Mis à jour:', map: {'Guide':'Guide','Best Teams':'Meilleures équipes','Stay updated':'Restez informé','Redeem your Daily Gifts':'Échangez vos Cadeaux Quotidiens','Event':'Événement',
      'Best Meta Teams and Combos':'Meilleures Équipes et Combos', 'for':'pour', 'How to Get a War Flag?':'Comment Obtenir une Bandeira de Guerra?',
      'New Hero':'Nouveau Héros', 'Monthly':'Mensuel', 'Calendar':'Calendrier',
      'Mushy and Shroom':'Champi et Gnon',
      'Mushy & Shroom':'Champi et Gnon', 'New':'Nouvelle',
      'Updated':'Mis à jour', 'Missions':'Missions', 'Tips':'Conseils',
    }},
    de: {updatedPrefix: 'Aktualisiert:', map: {'Guide':'Leitfaden','Best Teams':'Beste Teams','Stay updated':'Bleiben Sie informiert','Redeem your Daily Gifts':'Löse deine täglichen Geschenke ein','Event':'Event',
      'Best Meta Teams and Combos':'Beste Meta-Teams und Combos', 'for':'für', 'How to Get a War Flag?':'Wie bekomme ich eine Kriegsflagge?',
      'New Hero':'Neuer Held', 'Monthly':'Monatlich', 'Calendar':'Kalender',
      'Mushy and Shroom':'Champi und Gnon',
      'Mushy & Shroom':'Champi und Gnon', 'New':'Neu',
      'Updated':'Aktualisiert', 'Missions':'Missionen', 'Tips':'Tipps',
    }},
    ja: {updatedPrefix: '更新:', map: {'Guide':'ガイド','Best Teams':'ベストチーム','Stay updated':'最新情報をチェック','Redeem your Daily Gifts':'毎日のギフトを受け取る','Event':'イベント',
      'Best Meta Teams and Combos':'ベストメタチームとコンボ', 'for':'ため', 'How to Get a War Flag?':'戦争の旗を手に入れる方法',
      'New Hero':'新しいヒーロー', 'Monthly':'毎月', 'Calendar':'カレンダー',
      'Mushy and Shroom':'マッシーとシュルーム', 'Skin':'スキン', 
      'Mushy & Shroom':'マッシーとシュルーム', 'New':'新しい', 
      'Updated':'更新', 'Missions':'ミッション', 'Tips':'ヒント',
    }},
    
  };

  function escapeRegExp(text){
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function detectLang(){
    try{
      // 1) Prefer <html lang="xx"> when present and valid
      if(document.documentElement && document.documentElement.lang){
        var h = document.documentElement.lang.slice(0,2).toLowerCase();
        if(h && translations[h]) return h;
      }
      // 2) Fallback to pathname pattern (page file names like page-pt.html)
      var m2 = location.pathname.match(/-([a-z]{2})\.html$/i);
      if(m2 && translations[m2[1].toLowerCase()]) return m2[1].toLowerCase();
      // 3) Last resort: small hidden language-link (but only if it actually points to a valid code)
      var langLink = document.querySelector('.language-link');
      if(langLink && langLink.href){
        var m = langLink.href.match(/-([a-z]{2})\.html$/i);
        if(m && translations[m[1].toLowerCase()]) return m[1].toLowerCase();
      }
    }catch(e){}
    return 'en';
  }

  function applyTranslations(text, lang){
    if(lang==='en') return text;
    const map = translations[lang] && translations[lang].map || {};
    let out = text;
    Object.keys(map).sort(function(a, b){ return b.length - a.length; }).forEach(k=>{
      var pattern = /[^A-Za-z0-9_& ]/.test(k)
        ? new RegExp(escapeRegExp(k), 'gi')
        : new RegExp('\\b' + escapeRegExp(k) + '\\b', 'gi');
      out = out.replace(pattern, map[k]);
    });
    return out;
  }

  function translateUpdated(updated, lang){
    if(!updated) return updated;
    const parts = updated.split(':');
    if(parts.length<2) return updated;
    const rest = parts.slice(1).join(':').trim();
    const prefix = translations[lang] ? translations[lang].updatedPrefix : translations.en.updatedPrefix;
    return prefix + ' ' + rest;
  }

  var localizedLinkAvailability = {};

  function getLocalizedLink(baseLink, lang){
    if(lang === 'en') return baseLink;
    // Only the gifts pages currently have these HWDE translations.
    if(['ru', 'ko', 'pl'].includes(lang) && !baseLink.endsWith('gifts-hwde-en.html')) return baseLink;
    return baseLink.replace(/-en\.html$/,'-' + lang + '.html');
  }

  function checkLinkExists(url, callback){
    if(!url || typeof callback !== 'function') return;
    if(Object.prototype.hasOwnProperty.call(localizedLinkAvailability, url)){
      callback(localizedLinkAvailability[url]);
      return;
    }

    function finish(exists){
      localizedLinkAvailability[url] = !!exists;
      callback(!!exists);
    }

    if(window.fetch){
      fetch(url, { method: 'HEAD' })
        .then(function(response){
          if(response && response.ok){
            finish(true);
            return;
          }
          return fetch(url, { method: 'GET' }).then(function(getResponse){
            finish(!!(getResponse && getResponse.ok));
          }).catch(function(){ finish(false); });
        })
        .catch(function(){
          fetch(url, { method: 'GET' })
            .then(function(response){ finish(!!(response && response.ok)); })
            .catch(function(){ finish(false); });
        });
      return;
    }

    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.onreadystatechange = function(){
      if(xhr.readyState === 4){
        finish(xhr.status >= 200 && xhr.status < 300);
      }
    };
    xhr.onerror = function(){ finish(false); };
    try{ xhr.send(); }catch(e){ finish(false); }
  }

  function resolveLocalizedCarouselLinks(){
    var lang = detectLang();
    if(lang === 'en') return;

    var anchors = document.querySelectorAll('.carousel-slide a[data-base-link]');
    for(var i = 0; i < anchors.length; i++){
      (function(anchor){
        var baseLink = anchor.getAttribute('data-base-link');
        if(!baseLink) return;
        var localizedLink = getLocalizedLink(baseLink, lang);
        if(localizedLink === baseLink) return;

        checkLinkExists(localizedLink, function(exists){
          anchor.href = exists ? localizedLink : baseLink;
        });
      })(anchors[i]);
    }
  }

  function buildSlideHTML(s){
    const lang = detectLang();
    const localizedLink = getLocalizedLink(s.link, lang);
    const targetLink = lang === 'en' ? s.link : s.link;
    const altText = applyTranslations(s.alt, lang);
    const titleText = applyTranslations(s.title, lang);
    const strongText = applyTranslations(s.strong, lang);
    const updatedText = translateUpdated(s.updated, lang);

    return `\n<figure class="carousel-slide">\n  <a href="${targetLink}" data-base-link="${s.link}" data-localized-link="${localizedLink}">\n    <picture>\n      <source media="(min-width: 769px)" srcset="${s.src500}">\n      <img src="${s.src400}" alt="${altText}" title="${titleText}" loading="lazy">\n        <strong>${strongText}</strong>\n        <i>${updatedText}</i>\n  </a>\n</figure>`;
  }

  function inject(){
    const track = document.querySelector('.carousel-track');
    if(!track) return;
    const html = slides.map(buildSlideHTML).join('\n');
    track.innerHTML = html;
    resolveLocalizedCarouselLinks();
  }

  function initCarouselControls(){
    var track = document.querySelector('.carousel-track');
    if(!track) return;
    var prev = document.querySelector('.carousel-btn.prev');
    var next = document.querySelector('.carousel-btn.next');
    function getScrollAmount(){
      var first = track.querySelector('figure');
      if(first){
        return Math.round(first.getBoundingClientRect().width);
      }
      return Math.round(track.clientWidth * 0.9);
    }
    if(prev){
      prev.addEventListener('click', function(e){
        e.preventDefault();
        try{ track.scrollBy({left: -getScrollAmount(), behavior: 'smooth'}); }catch(err){ track.scrollLeft -= getScrollAmount(); }
      });
    }
    if(next){
      next.addEventListener('click', function(e){
        e.preventDefault();
        try{ track.scrollBy({left: getScrollAmount(), behavior: 'smooth'}); }catch(err){ track.scrollLeft += getScrollAmount(); }
      });
    }
    // allow keyboard arrows when focus inside carousel
    track.tabIndex = track.tabIndex || 0;
    track.addEventListener('keydown', function(e){
      if(e.key === 'ArrowLeft') { e.preventDefault(); track.scrollLeft -= getScrollAmount(); }
      if(e.key === 'ArrowRight') { e.preventDefault(); track.scrollLeft += getScrollAmount(); }
    });
  }
  
  // merge loaded JSON terms into the in-memory translations map
  function mergeTermsIntoTranslations(json){
    if(!json) return;
    try{
      Object.keys(json).forEach(function(k){
        var entry = json[k];
        if(!entry || typeof entry !== 'object') return;
        Object.keys(translations).forEach(function(langCode){
          try{
            if(entry[langCode] && typeof entry[langCode] === 'string'){
              translations[langCode] = translations[langCode] || {updatedPrefix: translations.en.updatedPrefix, map: {}};
              translations[langCode].map = translations[langCode].map || {};
              translations[langCode].map[k] = entry[langCode];
            }
          }catch(e){}
        });
      });
    }catch(e){}
  }

  // merge heroes list JSON into translations map
  function mergeHeroesIntoTranslations(json){
    if(!json) return;
    try{
      var list = json.heroes || json;
      if(Array.isArray(list)){
        for(var i=0;i<list.length;i++){
          var h = list[i];
          if(!h || !h.en) continue;
          var key = h.en;
          Object.keys(translations).forEach(function(langCode){
            try{
              var val = h[langCode] || h.en;
              translations[langCode] = translations[langCode] || {updatedPrefix: translations.en.updatedPrefix, map: {}};
              translations[langCode].map = translations[langCode].map || {};
              translations[langCode].map[key] = val;
            }catch(e){}
          });
        }
      }
    }catch(e){}
  }

  function fetchHeroesJSON(callback){
    var prefixes = ['../data/','../../data/','./data/','/hero-wars-dominion-era/data/'];
    var tried = 0;
    function tryNext(){
      if(tried>=prefixes.length){ if(callback) callback(null); return; }
      var url = prefixes[tried] + 'hwde-heroes-localization.json';
      tried++;
      if(window.fetch){
        fetch(url).then(function(r){ if(!r.ok) throw new Error('no'); return r.json(); }).then(function(j){ try{ mergeHeroesIntoTranslations(j); }catch(e){} if(callback) callback(j); }).catch(function(){ tryNext(); });
      } else {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.onreadystatechange = function(){
          if(xhr.readyState===4){
            if(xhr.status>=200 && xhr.status<300){
              try{ var j = JSON.parse(xhr.responseText); try{ mergeHeroesIntoTranslations(j); }catch(e){} if(callback) callback(j); }
              catch(e){ tryNext(); }
            } else tryNext();
          }
        };
        try{ xhr.send(); }catch(e){ tryNext(); }
      }
    }
    tryNext();
  }

  function updateSlideTexts(){
    try{
      var lang = detectLang();
      var elems = document.querySelectorAll('.carousel-slide strong');
      for(var i=0;i<elems.length;i++){
        var el = elems[i];
        if(!el || !el.textContent) continue;
        el.textContent = applyTranslations(el.textContent, lang);
      }
      var images = document.querySelectorAll('.carousel-slide img');
      for(var j=0;j<images.length;j++){
        var img = images[j];
        if(img.alt) img.alt = applyTranslations(img.alt, lang);
        var title = img.getAttribute('title');
        if(title) img.setAttribute('title', applyTranslations(title, lang));
      }
    }catch(e){}
  }

  // Titans JSON (some names like Mairi are in titans file)
  function mergeTitansIntoTranslations(json){
    if(!json) return;
    try{
      var list = json.titans || json;
      if(Array.isArray(list)){
        for(var i=0;i<list.length;i++){
          var h = list[i];
          if(!h || !h.en) continue;
          var key = h.en;
          Object.keys(translations).forEach(function(langCode){
            try{
              var val = h[langCode] || h.en;
              translations[langCode] = translations[langCode] || {updatedPrefix: translations.en.updatedPrefix, map: {}};
              translations[langCode].map = translations[langCode].map || {};
              translations[langCode].map[key] = val;
            }catch(e){}
          });
        }
      }
    }catch(e){}
  }

  function fetchTitansJSON(callback){
    var prefixes = ['../data/','../../data/','./data/','/hero-wars-dominion-era/data/'];
    var tried = 0;
    function tryNext(){
      if(tried>=prefixes.length){ if(callback) callback(null); return; }
      var url = prefixes[tried] + 'hwde-titans-localization.json';
      tried++;
      if(window.fetch){
        fetch(url).then(function(r){ if(!r.ok) throw new Error('no'); return r.json(); }).then(function(j){ try{ mergeTitansIntoTranslations(j); }catch(e){} if(callback) callback(j); }).catch(function(){ tryNext(); });
      } else {
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.onreadystatechange = function(){
          if(xhr.readyState===4){
            if(xhr.status>=200 && xhr.status<300){
              try{ var j = JSON.parse(xhr.responseText); try{ mergeTitansIntoTranslations(j); }catch(e){} if(callback) callback(j); }
              catch(e){ tryNext(); }
            } else tryNext();
          }
        };
        try{ xhr.send(); }catch(e){ tryNext(); }
      }
    }
    tryNext();
  }
  // terms localization (months etc.) — try load JSON from common relative paths
  var hwdeTermsLocalization = null;
  function fetchTermsJSON(callback){
    var prefixes = ['../data/','../../data/','./data/','/hero-wars-dominion-era/data/'];
    var tried = 0;
    function tryNext(){
      if(tried>=prefixes.length){ if(callback) callback(null); return; }
      var url = prefixes[tried] + 'hwde-terms-localization.json';
      tried++;
      if(window.fetch){
        fetch(url).then(function(r){ if(!r.ok) throw new Error('no'); return r.json(); }).then(function(j){ hwdeTermsLocalization = j; try{ mergeTermsIntoTranslations(j); }catch(e){} if(callback) callback(j); }).catch(function(){ tryNext(); });
      }else{
        // fallback XHR
        var xhr = new XMLHttpRequest();
        xhr.open('GET', url, true);
        xhr.onreadystatechange = function(){
          if(xhr.readyState===4){
            if(xhr.status>=200 && xhr.status<300){
              try{ hwdeTermsLocalization = JSON.parse(xhr.responseText); try{ mergeTermsIntoTranslations(hwdeTermsLocalization); }catch(e){} if(callback) callback(hwdeTermsLocalization); }
              catch(e){ tryNext(); }
            } else tryNext();
          }
        };
        try{ xhr.send(); }catch(e){ tryNext(); }
      }
    }
    tryNext();
  }

  function translateUpdated(updated, lang){
    if(!updated) return updated;
    var parts = updated.split(':');
    if(parts.length<2) return updated;
    var rest = parts.slice(1).join(':').trim();
    var prefix = translations[lang] ? translations[lang].updatedPrefix : translations.en.updatedPrefix;
    // replace English month names with localized if we have terms JSON
    if(hwdeTermsLocalization){
      try{
        var months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        for(var i=0;i<months.length;i++){
          var m = months[i];
          if(rest.indexOf(m)!==-1){
            var loc = (hwdeTermsLocalization[m] && hwdeTermsLocalization[m][lang]) || hwdeTermsLocalization[m] && hwdeTermsLocalization[m]['en'];
            if(loc){ rest = rest.replace(m, loc); break; }
          }
        }
      }catch(e){}
    }
    // Trim trailing punctuation (like a dot) before applying general term translations
    var trailing = '';
    var m = rest.match(/([\.!?）\)]\s*)$/);
    if(m){ trailing = m[0]; rest = rest.slice(0, -trailing.length).trim(); }
    try{ rest = applyTranslations(rest, lang); }catch(e){}
    return prefix + ' ' + (rest + (trailing || ''));
  }

  function updateAllUpdatedElements(){
    try{
      var lang = detectLang();
      // Find elements with Updated: text (common selectors)
      var nodes = document.querySelectorAll('i, .updated, .date, time');
      for(var j=0;j<nodes.length;j++){
        var n = nodes[j];
        if(!n || !n.textContent) continue;
        var txt = n.textContent.trim();
        if(txt.indexOf('Updated:')===0 || txt.indexOf('Last updated:')===0 || txt.indexOf('Updated')===0){
          n.textContent = translateUpdated(txt, lang);
        }
      }
      // Also update carousel slide i elements specifically
      var slidesI = document.querySelectorAll('.carousel-slide i');
      for(var k=0;k<slidesI.length;k++){
        var el = slidesI[k];
        var t = el.textContent.trim();
        if(t){ el.textContent = translateUpdated(t, detectLang()); }
      }
    }catch(e){}
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', function(){
    inject(); initCarouselControls();
    fetchTermsJSON(function(){ updateAllUpdatedElements(); updateSlideTexts(); });
    fetchHeroesJSON(function(){ updateSlideTexts(); updateAllUpdatedElements(); });
    fetchTitansJSON(function(){ updateSlideTexts(); updateAllUpdatedElements(); });
  });
  else {
    inject(); initCarouselControls();
    fetchTermsJSON(function(){ updateAllUpdatedElements(); updateSlideTexts(); });
    fetchHeroesJSON(function(){ updateSlideTexts(); updateAllUpdatedElements(); });
    fetchTitansJSON(function(){ updateSlideTexts(); updateAllUpdatedElements(); });
  }
})();
