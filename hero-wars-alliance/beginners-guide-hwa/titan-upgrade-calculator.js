(() => {
  const get = id => document.getElementById(id);
  const buttons = [...document.querySelectorAll('[data-mode]')];
  const language = document.documentElement.lang.toLowerCase().split('-')[0];
  const portuguese = {
    'Use Titan Potions or pay the emerald price for the same level range.': 'Use Poções de Titã ou pague em Esmeraldas para subir os mesmos níveis.',
    'Choose Unsummoned to include the Soul Stones needed to summon your titan.': 'Selecione Ainda não invocado para incluir as Pedras de Alma necessárias para invocar o titã.',
    'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.': 'Compare o custo em Pó de Fada e Ouro com o preço em Esmeraldas para melhorar um artefato.',
    'Choose Locked to include the fragments needed to activate the artifact.': 'Selecione Bloqueado para incluir os fragmentos necessários para ativar o artefato.',
    'Choose the current and target levels of an unlocked titan skin.': 'Escolha o nível atual e o nível desejado de uma skin de titã desbloqueada.',
    'Titan Potions': 'Poções de Titã',
    'Emeralds': 'Esmeraldas',
    'Titan Soul Stones': 'Pedras de Alma de Titã',
    'Gold': 'Ouro',
    'Fairy Dust': 'Pó de Fada',
    'Artifact Fragments': 'Fragmentos de Artefato',
    'Titan Skin Stones': 'Pedras de Skin de Titã',
    'Locked': 'Bloqueado',
    'Unsummoned': 'Ainda não invocado',
    '6 (Absolute Star)': '6 (Estrela Absoluta)',
    'Or pay in Emeralds': 'Ou pague em Esmeraldas',
    'Current stars': 'Estrelas atuais',
    'Target stars': 'Estrelas desejadas',
    'Current level': 'Nível atual',
    'Target level': 'Nível desejado',
    'Enter a whole number of zero or more for {resource}.': 'Informe um número inteiro maior ou igual a zero para {resource}.',
    '{amount} still needed': 'Faltam {amount}',
    'Choose the titan-upgrade-costs.json file from this calculator.': 'Selecione o arquivo titan-upgrade-costs.json desta calculadora.',
    'Upgrade data could not be loaded. Select the local data file to continue.': 'Não foi possível carregar os dados. Selecione o arquivo local para continuar.'
  };
  const german = {
    'Use Titan Potions or pay the emerald price for the same level range.': 'Verwende Titanentränke oder bezahle mit Smaragden, um dieselbe Zielstufe zu erreichen.',
    'Choose Unsummoned to include the Soul Stones needed to summon your titan.': 'Wähle Noch nicht beschworen, um die Seelensteine für die Beschwörung einzurechnen.',
    'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.': 'Vergleiche für ein Artefakt die Kosten in Feenstaub und Gold mit dem Preis in Smaragden.',
    'Choose Locked to include the fragments needed to activate the artifact.': 'Wähle Gesperrt, um die Fragmente zum Freischalten des Artefakts einzurechnen.',
    'Choose the current and target levels of an unlocked titan skin.': 'Wähle die aktuelle Stufe und die Zielstufe eines freigeschalteten Titanen-Skins.',
    'Titan Potions': 'Titanentränke',
    'Emeralds': 'Smaragde',
    'Titan Soul Stones': 'Titanen-Seelensteine',
    'Gold': 'Gold',
    'Fairy Dust': 'Feenstaub',
    'Artifact Fragments': 'Artefaktfragmente',
    'Titan Skin Stones': 'Titanen-Skin-Steine',
    'Locked': 'Gesperrt',
    'Unsummoned': 'Noch nicht beschworen',
    '6 (Absolute Star)': '6 (Absoluter Stern)',
    'Or pay in Emeralds': 'Oder mit Smaragden bezahlen',
    'Current stars': 'Aktuelle Sterne',
    'Target stars': 'Gewünschte Sterne',
    'Current level': 'Aktuelle Stufe',
    'Target level': 'Zielstufe',
    'Enter a whole number of zero or more for {resource}.': 'Gib für „{resource}“ eine ganze Zahl ab null ein.',
    '{amount} still needed': 'Es fehlen {amount}',
    'Choose the titan-upgrade-costs.json file from this calculator.': 'Wähle die Datei titan-upgrade-costs.json dieses Rechners aus.',
    'Upgrade data could not be loaded. Select the local data file to continue.': 'Die Upgrade-Daten konnten nicht geladen werden. Wähle die lokale Datei aus, um fortzufahren.'
  };
  const french = {
    'Use Titan Potions or pay the emerald price for the same level range.': 'Utilisez des potions de titan ou payez en émeraudes pour atteindre le même niveau.',
    'Choose Unsummoned to include the Soul Stones needed to summon your titan.': 'Sélectionnez Non invoqué pour inclure les pierres d’âme nécessaires à l’invocation de votre titan.',
    'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.': 'Comparez le coût en poussière de fée et en or au prix en émeraudes pour améliorer un artefact.',
    'Choose Locked to include the fragments needed to activate the artifact.': 'Sélectionnez Verrouillé pour inclure les fragments nécessaires à l’activation de l’artefact.',
    'Choose the current and target levels of an unlocked titan skin.': 'Sélectionnez le niveau actuel et le niveau souhaité d’un skin de titan débloqué.',
    'Titan Potions': 'Potions de titan',
    'Emeralds': 'Émeraudes',
    'Titan Soul Stones': 'Pierres d’âme de titan',
    'Gold': 'Or',
    'Fairy Dust': 'Poussière de fée',
    'Artifact Fragments': 'Fragments d’artefact',
    'Titan Skin Stones': 'Pierres de skin de titan',
    'Locked': 'Verrouillé',
    'Unsummoned': 'Non invoqué',
    '6 (Absolute Star)': '6 (Étoile absolue)',
    'Or pay in Emeralds': 'Ou payez en émeraudes',
    'Current stars': 'Étoiles actuelles',
    'Target stars': 'Étoiles souhaitées',
    'Current level': 'Niveau actuel',
    'Target level': 'Niveau souhaité',
    'Enter a whole number of zero or more for {resource}.': 'Saisissez un nombre entier supérieur ou égal à zéro pour « {resource} ».',
    '{amount} still needed': 'Il en manque {amount}',
    'Choose the titan-upgrade-costs.json file from this calculator.': 'Sélectionnez le fichier titan-upgrade-costs.json de ce calculateur.',
    'Upgrade data could not be loaded. Select the local data file to continue.': 'Impossible de charger les données. Sélectionnez le fichier local pour continuer.'
  };
  const spanish = {
    'Use Titan Potions or pay the emerald price for the same level range.': 'Usa pociones de titán o paga con esmeraldas para alcanzar el mismo nivel.',
    'Choose Unsummoned to include the Soul Stones needed to summon your titan.': 'Selecciona Sin invocar para incluir las piedras de alma necesarias para invocar al titán.',
    'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.': 'Compara el coste en polvo de hada y oro con el precio en esmeraldas para mejorar un artefacto.',
    'Choose Locked to include the fragments needed to activate the artifact.': 'Selecciona Bloqueado para incluir los fragmentos necesarios para activar el artefacto.',
    'Choose the current and target levels of an unlocked titan skin.': 'Elige el nivel actual y el nivel objetivo de un aspecto de titán desbloqueado.',
    'Titan Potions': 'Pociones de titán',
    'Emeralds': 'Esmeraldas',
    'Titan Soul Stones': 'Piedras de alma de titán',
    'Gold': 'Oro',
    'Fairy Dust': 'Polvo de hada',
    'Artifact Fragments': 'Fragmentos de artefacto',
    'Titan Skin Stones': 'Piedras de aspecto de titán',
    'Locked': 'Bloqueado',
    'Unsummoned': 'Sin invocar',
    '6 (Absolute Star)': '6 (Estrella Absoluta)',
    'Or pay in Emeralds': 'O paga con esmeraldas',
    'Current stars': 'Estrellas actuales',
    'Target stars': 'Estrellas objetivo',
    'Current level': 'Nivel actual',
    'Target level': 'Nivel objetivo',
    'Enter a whole number of zero or more for {resource}.': 'Introduce un número entero mayor o igual a cero en «{resource}».',
    '{amount} still needed': '{amount} por conseguir',
    'Choose the titan-upgrade-costs.json file from this calculator.': 'Selecciona el archivo titan-upgrade-costs.json de esta calculadora.',
    'Upgrade data could not be loaded. Select the local data file to continue.': 'No se pudieron cargar los datos. Selecciona el archivo local para continuar.'
  };
  const japanese = {
    'Use Titan Potions or pay the emerald price for the same level range.': 'タイタンポーションを使うか、エメラルドで支払うことで、現在のレベルから同じ目標レベルまで上げられます。',
    'Choose Unsummoned to include the Soul Stones needed to summon your titan.': '「未召喚」を選ぶと、タイタンの召喚に必要なソウルストーンも計算に含まれます。',
    'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.': 'アーティファクト1個の強化に必要なフェアリーダストとゴールドの量を、エメラルドで支払う場合の費用と比較できます。',
    'Choose Locked to include the fragments needed to activate the artifact.': '「未解放」を選ぶと、アーティファクトの解放に必要な破片も計算に含まれます。',
    'Choose the current and target levels of an unlocked titan skin.': '解放済みのタイタンスキンについて、現在のレベルと目標レベルを選びます。',
    'Titan Potions': 'タイタンポーション',
    'Emeralds': 'エメラルド',
    'Titan Soul Stones': 'タイタンのソウルストーン',
    'Gold': 'ゴールド',
    'Fairy Dust': 'フェアリーダスト',
    'Artifact Fragments': 'アーティファクトの破片',
    'Titan Skin Stones': 'タイタンのスキンストーン',
    'Locked': '未解放',
    'Unsummoned': '未召喚',
    '6 (Absolute Star)': '6（絶対スター）',
    'Or pay in Emeralds': 'エメラルドで支払う場合',
    'Current stars': '現在の星の数',
    'Target stars': '目標の星の数',
    'Current level': '現在のレベル',
    'Target level': '目標レベル',
    'Enter a whole number of zero or more for {resource}.': '「{resource}」には0以上の整数を入力してください。',
    '{amount} still needed': 'あと{amount}必要',
    'Choose the titan-upgrade-costs.json file from this calculator.': 'この計算ツールの titan-upgrade-costs.json ファイルを選んでください。',
    'Upgrade data could not be loaded. Select the local data file to continue.': '育成データを読み込めませんでした。続けるには、ローカルのデータファイルを選んでください。'
  };
  const russian = {
    'Use Titan Potions or pay the emerald price for the same level range.': 'Используйте зелья титанов или заплатите изумрудами за тот же диапазон уровней.',
    'Choose Unsummoned to include the Soul Stones needed to summon your titan.': 'Выберите «Не призван», чтобы учесть камни души, необходимые для призыва титана.',
    'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.': 'Сравните затраты волшебной пыльцы и золота с ценой в изумрудах для одного артефакта.',
    'Choose Locked to include the fragments needed to activate the artifact.': 'Выберите «Заблокирован», чтобы учесть фрагменты для активации артефакта.',
    'Choose the current and target levels of an unlocked titan skin.': 'Выберите текущий и желаемый уровни уже открытого облика титана.',
    'Titan Potions': 'Зелья титанов',
    'Emeralds': 'Изумруды',
    'Titan Soul Stones': 'Камни души титана',
    'Gold': 'Золото',
    'Fairy Dust': 'Волшебная пыльца',
    'Artifact Fragments': 'Фрагменты артефакта',
    'Titan Skin Stones': 'Камни облика титанов',
    'Locked': 'Заблокирован',
    'Unsummoned': 'Не призван',
    '6 (Absolute Star)': '6 (Абсолютная звезда)',
    'Or pay in Emeralds': 'Или заплатить изумрудами',
    'Current stars': 'Текущее число звёзд',
    'Target stars': 'Желаемое число звёзд',
    'Current level': 'Текущий уровень',
    'Target level': 'Желаемый уровень',
    'Enter a whole number of zero or more for {resource}.': 'В поле «{resource}» введите целое число не меньше нуля.',
    '{amount} still needed': 'не хватает: {amount}',
    'Choose the titan-upgrade-costs.json file from this calculator.': 'Выберите файл titan-upgrade-costs.json из папки этого калькулятора.',
    'Upgrade data could not be loaded. Select the local data file to continue.': 'Не удалось загрузить данные об улучшениях. Чтобы продолжить, выберите локальный файл данных.'
  };
  const korean = {
    'Use Titan Potions or pay the emerald price for the same level range.': '같은 레벨 구간을 올릴 때 타이탄 물약을 사용하거나 에메랄드로 비용을 지불할 수 있습니다.',
    'Choose Unsummoned to include the Soul Stones needed to summon your titan.': '타이탄 소환에 필요한 영혼석까지 포함하려면 ‘미소환’을 선택하세요.',
    'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.': '아티팩트 하나를 강화하는 데 드는 요정 가루와 골드 비용을 에메랄드 비용과 비교하세요.',
    'Choose Locked to include the fragments needed to activate the artifact.': '아티팩트 활성화에 필요한 조각까지 포함하려면 ‘잠김’을 선택하세요.',
    'Choose the current and target levels of an unlocked titan skin.': '이미 해제한 타이탄 스킨의 현재 레벨과 목표 레벨을 선택하세요.',
    'Titan Potions': '타이탄 물약',
    'Emeralds': '에메랄드',
    'Titan Soul Stones': '타이탄 영혼석',
    'Gold': '골드',
    'Fairy Dust': '요정 가루',
    'Artifact Fragments': '아티팩트 조각',
    'Titan Skin Stones': '타이탄 스킨 스톤',
    'Locked': '잠김',
    'Unsummoned': '미소환',
    '6 (Absolute Star)': '6 (최고 별 등급)',
    'Or pay in Emeralds': '또는 에메랄드로 결제',
    'Current stars': '현재 별 개수',
    'Target stars': '목표 별 개수',
    'Current level': '현재 레벨',
    'Target level': '목표 레벨',
    'Enter a whole number of zero or more for {resource}.': '‘{resource}’ 항목에 0 이상의 정수를 입력하세요.',
    '{amount} still needed': '추가 필요 수량: {amount}',
    'Choose the titan-upgrade-costs.json file from this calculator.': '이 계산기 폴더에서 titan-upgrade-costs.json 파일을 선택하세요.',
    'Upgrade data could not be loaded. Select the local data file to continue.': '육성 데이터를 불러오지 못했습니다. 계속하려면 로컬 데이터 파일을 선택하세요.'
  };
  const polish = {
    'Use Titan Potions or pay the emerald price for the same level range.': 'Użyj mikstur tytanów lub zapłać szmaragdami za ten sam zakres poziomów.',
    'Choose Unsummoned to include the Soul Stones needed to summon your titan.': 'Wybierz „Nieprzywołany”, aby uwzględnić kamienie duszy potrzebne do przywołania tytana.',
    'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.': 'Porównaj koszt ulepszenia jednego artefaktu w magicznym pyle i złocie z ceną w szmaragdach.',
    'Choose Locked to include the fragments needed to activate the artifact.': 'Wybierz „Zablokowany”, aby uwzględnić fragmenty potrzebne do aktywacji artefaktu.',
    'Choose the current and target levels of an unlocked titan skin.': 'Wybierz obecny i docelowy poziom odblokowanej skórki tytana.',
    'Titan Potions': 'Mikstury tytanów',
    'Emeralds': 'Szmaragdy',
    'Titan Soul Stones': 'Kamienie duszy tytana',
    'Gold': 'Złoto',
    'Fairy Dust': 'Magiczny pył',
    'Artifact Fragments': 'Fragmenty artefaktu',
    'Titan Skin Stones': 'Kamienie skórek tytanów',
    'Locked': 'Zablokowany',
    'Unsummoned': 'Nieprzywołany',
    '6 (Absolute Star)': '6 (Gwiazda Absolutna)',
    'Or pay in Emeralds': 'Lub zapłać szmaragdami',
    'Current stars': 'Obecna liczba gwiazdek',
    'Target stars': 'Docelowa liczba gwiazdek',
    'Current level': 'Obecny poziom',
    'Target level': 'Docelowy poziom',
    'Enter a whole number of zero or more for {resource}.': 'W polu „{resource}” wpisz liczbę całkowitą nie mniejszą niż zero.',
    '{amount} still needed': 'brakuje: {amount}',
    'Choose the titan-upgrade-costs.json file from this calculator.': 'Wybierz plik titan-upgrade-costs.json z folderu tego kalkulatora.',
    'Upgrade data could not be loaded. Select the local data file to continue.': 'Nie udało się wczytać danych o ulepszeniach. Wybierz lokalny plik danych, aby kontynuować.'
  };
  const translations = { pt: portuguese, de: german, fr: french, es: spanish, ja: japanese, ru: russian, ko: korean, pl: polish }[language];
  const translate = message => translations?.[message] ?? message;
  const hints = {
    level: 'Use Titan Potions or pay the emerald price for the same level range.',
    evolution: 'Choose Unsummoned to include the Soul Stones needed to summon your titan.',
    artifactLevel: 'Compare the Fairy Dust and Gold cost with the emerald price for one artifact.',
    artifactStars: 'Choose Locked to include the fragments needed to activate the artifact.',
    skin: 'Choose the current and target levels of an unlocked titan skin.'
  };
  const numberLocales = { pt: 'pt-BR', de: 'de-DE', fr: 'fr-FR', es: 'es-ES', ja: 'ja-JP', ru: 'ru-RU', ko: 'ko-KR', pl: 'pl-PL' };
  const format = new Intl.NumberFormat(numberLocales[language] ?? 'en-US', { useGrouping: 'always' });
  const balances = new Map();
  const icons = {
    'Titan Potions': 'titan-potion',
    'Emeralds': 'emeralds',
    'Titan Soul Stones': 'titan-soul-stones',
    'Gold': 'gold',
    'Fairy Dust': 'fairy-dust',
    'Artifact Fragments': 'titan-weapon-artifact',
    'Titan Skin Stones': 'titan-skin-stone'
  };
  let data;
  let mode = 'level';
  let levels = [];

  function table() {
    return data[mode === 'evolution' ? get('titan-type').value : mode];
  }

  function resourceLabel(name, text = name) {
    const label = document.createElement('span');
    label.className = 'titan-resource-label';
    if (Object.hasOwn(icons, name)) {
      const icon = document.createElement('img');
      icon.src = '../images/events/shared/' + icons[name] + '.webp';
      icon.alt = '';
      icon.width = 32;
      icon.height = 32;
      label.append(icon);
    }
    label.append(translate(text));
    return label;
  }

  function setOptions(select, values, selected) {
    select.replaceChildren(...values.map(value => {
      let label = String(value);
      if (value === 0) label = mode === 'artifactStars' ? 'Locked' : 'Unsummoned';
      if (value === 6 && (mode === 'evolution' || mode === 'artifactStars')) label = '6 (Absolute Star)';
      return new Option(translate(label), String(value));
    }));
    select.value = String(selected);
  }

  function updateTargets(preferred) {
    const choices = levels.filter(value => value >= Number(get('from').value));
    setOptions(get('to'), choices, choices.includes(preferred) ? preferred : choices[0]);
  }

  function render() {
    const from = Number(get('from').value);
    const to = Number(get('to').value);
    const result = get('result');
    const list = document.createElement('dl');
    for (const input of get('inventory').querySelectorAll('input')) {
      const available = Number(input.value);
      if (!input.validity.valid || !Number.isSafeInteger(available) || available < 0) {
        result.textContent = translate('Enter a whole number of zero or more for {resource}.')
          .replace('{resource}', translate(input.name));
        return;
      }
      const costs = table()[input.name];
      const total = costs[to] - costs[from];
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const amount = document.createElement('dd');
      term.append(resourceLabel(input.name, input.name === 'Emeralds' ? 'Or pay in Emeralds' : input.name));
      amount.textContent = format.format(total);
      if (available > 0) {
        const remaining = format.format(Math.max(0, total - available));
        amount.textContent += ' (' + translate('{amount} still needed').replace('{amount}', remaining) + ')';
      }
      row.append(term, amount);
      list.append(row);
    }
    result.replaceChildren(list);
  }

  function configure() {
    const resources = Object.entries(table());
    const stars = mode === 'evolution' || mode === 'artifactStars';
    levels = Array.from(resources[0][1].keys()).filter(value => {
      if (mode === 'evolution' && get('titan-type').value === 'superEvolution') return value === 0 || value >= 3;
      return stars || value >= 1;
    });
    const button = buttons.find(item => item.dataset.mode === mode);
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    get('type-field').hidden = mode !== 'evolution';
    get('mode-title').textContent = button.textContent.trim();
    get('mode-help').textContent = translate(hints[mode]);
    get('from-label').textContent = translate(stars ? 'Current stars' : 'Current level');
    get('to-label').textContent = translate(stars ? 'Target stars' : 'Target level');
    setOptions(get('from'), levels, levels[0]);
    updateTargets(levels[1]);
    get('inventory').replaceChildren(...resources.map(([name]) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'number';
      input.min = '0';
      input.step = '1';
      input.name = name;
      input.value = balances.get(name) || '0';
      label.append(resourceLabel(name), input);
      return label;
    }));
    render();
  }

  function initialize(payload) {
    for (const key of [...Object.keys(hints), 'superEvolution']) {
      const columns = Object.values(payload[key]);
      if (!columns.length || columns.some(values => !Array.isArray(values) || values.length < 2 ||
        values.length !== columns[0].length || values.some((v, i) =>
          !Number.isSafeInteger(v) || v < 0 || (i > 0 && v < values[i - 1])))) {
        throw new Error('Invalid upgrade table');
      }
    }
    data = payload;
    configure();
    get('planner').disabled = false;
    get('load-status').hidden = true;
    get('local-data').hidden = true;
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    if (mode === button.dataset.mode) return;
    mode = button.dataset.mode;
    configure();
  }));
  get('titan-type').addEventListener('change', configure);
  get('from').addEventListener('change', () => {
    updateTargets(Number(get('to').value));
    render();
  });
  get('to').addEventListener('change', render);
  get('inventory').addEventListener('input', event => {
    balances.set(event.target.name, event.target.value);
    render();
  });
  get('local-data').querySelector('input').addEventListener('change', async event => {
    const file = event.target.files[0];
    if (!file) return;
    try {
      initialize(JSON.parse(await file.text()));
    } catch {
      get('load-status').textContent = translate('Choose the titan-upgrade-costs.json file from this calculator.');
    }
  });
  async function load() {
    try {
      const response = await fetch('./titan-upgrade-costs.json');
      if (!response.ok) throw new Error('Upgrade data unavailable');
      initialize(await response.json());
    } catch {
      get('load-status').textContent = translate('Upgrade data could not be loaded. Select the local data file to continue.');
      get('local-data').hidden = false;
    }
  }
  load();
})();
