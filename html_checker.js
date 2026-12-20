const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const ROOT_DIR = __dirname;
const EXPECTED_LANGS_GLOBAL = new Set(['en', 'pt', 'ja', 'es', 'fr', 'de', 'x-default']);
const EXPECTED_LANGS_BILINGUAL = new Set(['en', 'pt', 'x-default']);
const EXPECTED_LANGS_ENGLISH_ONLY = new Set(['en', 'x-default']);
const VALID_LANGUAGE_CODES = [...EXPECTED_LANGS_GLOBAL].filter(code => code !== 'x-default').concat('ru', 'ko', 'pl');
const VALID_HREFLANGS = [...VALID_LANGUAGE_CODES, 'x-default'];
const EXPECTED_LANGS_NAV09 = new Set(VALID_HREFLANGS);

// Faixas editoriais, não limites do Google. O corte depende da largura exibida.
const defaultSeo = { titleMax: 70, minDesc: 120, maxDesc: 160 };
const seoByLang = {
    ru: defaultSeo,
    pl: defaultSeo,
    de: { ...defaultSeo, titleMax: 75, maxDesc: 165 },
    fr: { ...defaultSeo, titleMax: 75, maxDesc: 165 },
    ja: { titleMax: 40, minDesc: 65, maxDesc: 120 },
    ko: { titleMax: 45, minDesc: 60, maxDesc: 105 }
};

const HERO_WARS_LANG_URL_EXCEPTIONS = new Set([
    'hero-wars-alliance/events-tips-hwa/dorian-skin-plus-charisma-shop.html',
    'hero-wars-alliance/events-tips-hwa/electra-skin-plus-charisma-shop.html',
    'hero-wars-alliance/event-hwa/ancient-awakening-firstborn-force.html',
    'hero-wars-alliance/event-hwa/ancient-awakening-main-event.html',
    'hero-wars-alliance/event-hwa/ancient-awakening-unstable-equilibrium.html',
    'hero-wars-alliance/event-hwa/trade-routes-bountiful-roads-en.html'
]);

function collectAlternateLinks($) {
    const alternates = [];
    $('link[rel="alternate"]').each((i, elem) => {
        const hreflang = $(elem).attr('hreflang');
        const href = $(elem).attr('href');
        if (hreflang) {
            alternates.push({ hreflang, href: href || '' });
        }
    });
    return alternates;
}

function isModernHeroWarsPage(filePath) {
    const relativePath = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
    return relativePath.startsWith('hero-wars-alliance/') ||
           relativePath.startsWith('hero-wars-dominion-era/');
}

function isHeroWarsLangUrlException(filePath) {
    const relativePath = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
    return HERO_WARS_LANG_URL_EXCEPTIONS.has(relativePath);
}

function getHrefFileName(href) {
    if (!href) {
        return '';
    }

    let pathname = href.split('#')[0].split('?')[0];
    try {
        pathname = new URL(href).pathname;
    } catch (e) {
        // href relativo: usa o valor limpo acima
    }

    const decodedPathname = decodeURIComponent(pathname);
    return decodedPathname.split(/[\\/]/).pop() || '';
}

function acceptedLanguagePatterns(lang) {
    return [`-${lang}.html`, `-${lang}-hwa.html`, `-${lang}-...html`];
}

function getTrailingLanguageCode(fileName) {
    return VALID_LANGUAGE_CODES.find(lang =>
        fileName.endsWith(`-${lang}.html`) ||
        fileName.endsWith(`-${lang}-hwa.html`)
    ) || null;
}

function hrefMatchesLanguagePage(href, lang) {
    const fileName = getHrefFileName(href).toLowerCase();
    const trailingLang = getTrailingLanguageCode(fileName);

    if (trailingLang) {
        return trailingLang === lang;
    }

    return fileName.endsWith('.html') && fileName.includes(`-${lang}-`);
}

function expectedCanonicalLanguageForHtmlLang(lang) {
    const code = (lang || '').trim().toLowerCase().split(/[-_]/)[0];
    return VALID_LANGUAGE_CODES.includes(code) ? code : '';
}

function hasMultilingualAlternates(hreflangs) {
    return hreflangs.has('en') &&
           hreflangs.has('x-default') &&
           [...hreflangs].some(lang => !['en', 'x-default'].includes(lang));
}

function normalizeHrefForComparison(href) {
    return (href || '').split('#')[0];
}

function findFiles(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat && stat.isDirectory()) {
            results = results.concat(findFiles(filePath));
        } else if (file.endsWith('.html') || file.endsWith('.js')) {
            results.push(filePath);
        }
    });
    return results;
}

function checkFile(filePath) {
    const issues = [];
    try {
        const content = fs.readFileSync(filePath, 'utf-8');
        const $ = cheerio.load(content);

        // Pular páginas de redirecionamento
        const titleText = $('title').text().trim();
        if (titleText === 'Redirecting...' || titleText === 'Redirecionando...') {
            return issues; // sem issues
        }
        const shouldCheckModernHeroWarsLangUrls =
            isModernHeroWarsPage(filePath) && !isHeroWarsLangUrlException(filePath);

        // Páginas que não devem ter anúncios (páginas legais, contato, etc.)
        const noAdsPages = [
            'Política de Privacidade', 'Privacy Policy', 'Termos de Uso', 'Terms of Use',
            'Contato', 'Contact', 'Sobre', 'About', 'Disclaimer', 'Aviso Legal',
            'Legal Notice', 'Sobre Nós', 'About Us'
        ];
        const isNoAdsPage = noAdsPages.some(noAdsTitle => titleText.includes(noAdsTitle)) ||
                            filePath.includes('404.html') ||
                            filePath.includes('calendar-hwa') ||
                            filePath.includes('Documentos\\') && (
                                filePath.includes('about.html') ||
                                filePath.includes('aviso-legal.html') ||
                                filePath.includes('Contact.html') ||
                                filePath.includes('Contato.html') ||
                                filePath.includes('disclaimer.html') ||
                                filePath.includes('Política de privacidade.html') ||
                                filePath.includes('PrivacyPolicy.html') ||
                                filePath.includes('Sobre.html') ||
                                filePath.includes('Termos de uso.html') ||
                                filePath.includes('TermsofUse.html')
                            );

        // Verificar <title>
        const pageLang = expectedCanonicalLanguageForHtmlLang($('html').attr('lang')) || getTrailingLanguageCode(path.basename(filePath));
        const { titleMax, minDesc, maxDesc } = seoByLang[pageLang] || defaultSeo;
        const titleElements = $('title');
        if (titleElements.length === 0) {
            issues.push('Faltando: <title>');
        } else if (titleElements.length > 1) {
            issues.push(`<title> duplicado: ${titleElements.length} elementos`);
        } else if (!titleText) {
            issues.push('Vazio: <title>');
        } else {
            if (titleText.length > titleMax) {
                issues.push(`Title muito longo: ${titleText.length} caracteres (máximo ${titleMax})`);
            }
        }

        // Verificar <h1>
        const h1Elements = $('h1');
        if (h1Elements.length === 0) {
            issues.push('Faltando: <h1>');
        } else if (h1Elements.length > 1) {
            issues.push(`<h1> duplicado: ${h1Elements.length} elementos`);
        } else {
            const h1Text = h1Elements.first().text().trim();
            if (h1Text.length > 85) {
                issues.push(`H1 muito longo: ${h1Text.length} caracteres (máximo 85)`);
            }
        }

        // Verificar <meta name="robots">
        const robotsMeta = $('meta[name="robots"]');
        if (robotsMeta.length) {
            const content = robotsMeta.attr('content');
            if (content && content.includes('noindex')) {
                issues.push('Página com noindex (verificar se é redirecionamento)');
            }
        }

        // Verificar <meta name="description">
        const descMeta = $('meta[name="description"]');
        if (descMeta.length > 0) {
            const descContent = descMeta.attr('content') || '';
            if (descContent.length < minDesc) {
                issues.push(`Descrição muito curta: ${descContent.length} caracteres (mínimo ${minDesc})`);
            } else if (descContent.length > maxDesc) {
                issues.push(`Descrição muito longa: ${descContent.length} caracteres (máximo ${maxDesc})`);
            }
        } else {
            issues.push('Faltando: <meta name="description">');
        }

        // Detectar script de nav para determinar idiomas esperados
        let expectedLangs = null; // null significa não verificar hreflang
        const navScripts = [];
        $('script[src]').each((i, elem) => {
            const src = $(elem).attr('src');
            if (src && src.includes('nav')) {
                navScripts.push(src);
            }
        });
        const hasNav = navScripts.length > 0;
        const hasNav09 = navScripts.some(src => src.includes('nav09-global'));
        const hasNav13 = navScripts.some(src => src.includes('nav13-global'));
        if (hasNav09) {
            expectedLangs = EXPECTED_LANGS_NAV09;
        } else if (hasNav13) {
            expectedLangs = EXPECTED_LANGS_GLOBAL;
        } else if (hasNav && (navScripts.some(src => src.includes('nav13-en-v2.js') || src.includes('nav13-pt-v2.js')))) {
            expectedLangs = EXPECTED_LANGS_BILINGUAL;
        } else if (hasNav && navScripts.some(src => src.includes('nav13-en-v27.js'))) {
            expectedLangs = EXPECTED_LANGS_ENGLISH_ONLY;
        } else if (hasNav && navScripts.some(src => src.includes('nav07z'))) {
            expectedLangs = EXPECTED_LANGS_BILINGUAL;
        } else if (!hasNav) {
            // Para páginas sem nav, verificar se usa estilo2024.css, mas não verificar hreflang (páginas antigas)
            const cssLinks = $('link[rel="stylesheet"][href*="estilo2024.css"]');
            if (cssLinks.length === 0) {
                // Caso contrário, definir baseado nos hreflangs presentes
                const hreflangsPresent = new Set(
                    collectAlternateLinks($).map(alternate => alternate.hreflang)
                );
                expectedLangs = hreflangsPresent;
            }
        }

        // Verificar hreflang
        const alternates = collectAlternateLinks($);
        const hreflangs = new Set(alternates.map(alternate => alternate.hreflang));
        const hreflangOccurrences = new Map();

        alternates.forEach(({ hreflang, href }) => {
            if (!hreflangOccurrences.has(hreflang)) {
                hreflangOccurrences.set(hreflang, []);
            }
            hreflangOccurrences.get(hreflang).push(href);
        });
        const shouldCheckModernHeroWarsMultilingualLangUrls =
            shouldCheckModernHeroWarsLangUrls && hasMultilingualAlternates(hreflangs);

        if (expectedLangs) {

            hreflangOccurrences.forEach((hrefs, hreflang) => {
                if (hrefs.length > 1) {
                    const uniqueHrefs = [...new Set(hrefs)];
                    if (uniqueHrefs.length > 1) {
                        issues.push(`More than one page for same language in hreflang: ${hreflang} -> ${uniqueHrefs.join(' | ')}`);
                    } else {
                        issues.push(`Hreflang duplicado para o idioma ${hreflang}: ${hrefs.length} entradas para ${uniqueHrefs[0]}`);
                    }
                }
            });

            const missingLangs = [...expectedLangs].filter(lang => !hreflangs.has(lang));
            if (missingLangs.length) {
                issues.push(`Hreflang faltando: ${missingLangs.join(', ')}`);
            }
        }

        if (shouldCheckModernHeroWarsMultilingualLangUrls) {
            const xDefaultHrefs = hreflangOccurrences.get('x-default') || [];
            const uniqueXDefaultHrefs = [...new Set(xDefaultHrefs)];
            const enHrefs = hreflangOccurrences.get('en') || [];
            const uniqueEnHrefs = [...new Set(enHrefs)];

            uniqueXDefaultHrefs.forEach(href => {
                if (!hrefMatchesLanguagePage(href, 'en')) {
                    issues.push(`x-default deve apontar para arquivo com idioma en (${acceptedLanguagePatterns('en').join(', ')}): ${href || '(href vazio)'}`);
                }
            });

            if (
                uniqueXDefaultHrefs.length === 1 &&
                uniqueEnHrefs.length === 1 &&
                normalizeHrefForComparison(uniqueXDefaultHrefs[0]) !== normalizeHrefForComparison(uniqueEnHrefs[0])
            ) {
                issues.push(`x-default diferente do hreflang en: esperado ${uniqueEnHrefs[0]}, encontrado ${uniqueXDefaultHrefs[0]}`);
            }
        }

        // Verificar canonical e hreflangs nos dois menus globais
        if (hasNav09 || hasNav13) {
            // Verificar canonical
            const canonical = $('link[rel="canonical"]');
            if (canonical.length === 0) {
                issues.push('Faltando: canonical link');
            } else if (canonical.length > 1) {
                issues.push('Canonical duplicado');
            } else {
                const href = canonical.attr('href');
                if (!href || !href.startsWith('https://alexandregames.com/')) {
                    issues.push('Canonical inválido ou não absoluto');
                } else {
                    // Verificar se o caminho do canonical corresponde ao arquivo
                    // Codificar o caminho relativo para comparar com a URL canonical (que usa %20, %C3%B3, etc.)
                    const relativePath = path.relative(ROOT_DIR, filePath).replace(/\\/g, '/');
                    const encodedRelativePath = relativePath.split('/').map(segment => 
                        encodeURIComponent(segment)
                    ).join('/');
                    const expectedCanonical = `https://alexandregames.com/${encodedRelativePath}`;
                    if (href !== expectedCanonical) {
                        issues.push(`Canonical não corresponde ao caminho: esperado ${expectedCanonical}, encontrado ${href}`);
                    }
                }
            }

            // Verificar hreflangs válidos
            $('link[rel="alternate"]').each((i, elem) => {
                const hreflang = $(elem).attr('hreflang');
                const href = $(elem).attr('href');
                if (hreflang && href) {
                    if (!href.startsWith('https://alexandregames.com/')) {
                        issues.push(`Hreflang ${hreflang} não é absoluto: ${href}`);
                    }
                    // Verificar se hreflang é válido (ex: en, pt, etc.)
                    if (!VALID_HREFLANGS.includes(hreflang)) {
                        issues.push(`Hreflang inválido: ${hreflang}`);
                    }
                }
            });
        }

        if (shouldCheckModernHeroWarsLangUrls) {
            alternates.forEach(({ hreflang, href }) => {
                if (VALID_LANGUAGE_CODES.includes(hreflang) && !hrefMatchesLanguagePage(href, hreflang)) {
                    issues.push(`hreflang ${hreflang} deve apontar para arquivo com idioma ${hreflang} (${acceptedLanguagePatterns(hreflang).join(', ')}): ${href || '(href vazio)'}`);
                }
            });
        }

        if (shouldCheckModernHeroWarsMultilingualLangUrls) {
            const canonical = $('link[rel="canonical"]');
            if (canonical.length === 1) {
                const href = canonical.attr('href') || '';
                const htmlLang = $('html').attr('lang') || '';
                const expectedLang = expectedCanonicalLanguageForHtmlLang(htmlLang);

                if (expectedLang && !hrefMatchesLanguagePage(href, expectedLang)) {
                    issues.push(`Canonical deve apontar para arquivo com idioma ${expectedLang} (${acceptedLanguagePatterns(expectedLang).join(', ')}) para html lang="${htmlLang}": ${href || '(href vazio)'}`);
                }
            }
        }

        // Verificar links internos quebrados
        $('a[href]').each((i, elem) => {
            const href = $(elem).attr('href');
            if (href && (href.startsWith('../') || href.startsWith('./') || (!href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:')))) {
                // Ignorar âncoras como #
                if (href !== '#') {
                    const decodedHref = decodeURIComponent(href.split('#')[0].split('?')[0]);
                    const fullPath = decodedHref.startsWith('/') ? path.resolve(ROOT_DIR, decodedHref.slice(1)) : path.resolve(path.dirname(filePath), decodedHref);
                    if (!fs.existsSync(fullPath)) {
                        issues.push(`Link quebrado interno: ${href}`);
                    }
                }
            }
        });

        // Verificar imagens quebradas
        $('img[src]').each((i, elem) => {
            const src = $(elem).attr('src');
            if (src && !src.startsWith('http') && !src.startsWith('#') && !src.startsWith('mailto:')) {
                const decodedSrc = decodeURIComponent(src.split('#')[0].split('?')[0]);
                const fullPath = decodedSrc.startsWith('/') ? path.resolve(ROOT_DIR, decodedSrc.slice(1)) : path.resolve(path.dirname(filePath), decodedSrc);
                if (!fs.existsSync(fullPath)) {
                    issues.push(`Imagem quebrada: ${src}`);
                }
            }
        });

        // Verificar links de stylesheet e outros
        $('link[href]').each((i, elem) => {
            const href = $(elem).attr('href');
            if (href && !href.startsWith('http') && !href.startsWith('#') && !href.startsWith('mailto:')) {
                const decodedHref = decodeURIComponent(href.split('#')[0].split('?')[0]);
                const fullPath = decodedHref.startsWith('/') ? path.resolve(ROOT_DIR, decodedHref.slice(1)) : path.resolve(path.dirname(filePath), decodedHref);
                if (!fs.existsSync(fullPath)) {
                    issues.push(`Link quebrado (link): ${href}`);
                }
            }
        });

        // Verificar scripts quebrados
        $('script[src]').each((i, elem) => {
            const src = $(elem).attr('src');
            if (src && !src.startsWith('http') && !src.startsWith('#') && !src.startsWith('mailto:')) {
                const decodedSrc = decodeURIComponent(src.split('#')[0].split('?')[0]);
                const fullPath = decodedSrc.startsWith('/') ? path.resolve(ROOT_DIR, decodedSrc.slice(1)) : path.resolve(path.dirname(filePath), decodedSrc);
                if (!fs.existsSync(fullPath)) {
                    issues.push(`Script quebrado: ${src}`);
                }
            }
        });

        // Verificar placeholders em URLs (##########)
        $('a[href], link[href], img[src], script[src]').each((i, elem) => {
            const tag = $(elem).prop('tagName').toLowerCase();
            let attr = '';
            if (tag === 'a' || tag === 'link') {
                attr = 'href';
            } else if (tag === 'img' || tag === 'script') {
                attr = 'src';
            }
            const value = $(elem).attr(attr);
            if (value && value.includes('##########')) {
                issues.push(`Placeholder encontrado em ${tag}[${attr}]: ${value}`);
            }
        });

        // Verificar anúncios (ads)
        if (!isNoAdsPage) {
            // Coletar todos os elementos no documento em ordem
            const allElements = [];
            $('html *').each((i, elem) => {
                allElements.push($(elem));
            });
            // Encontrar índices dos anúncios (script com src adsbygoogle no head como automático, ins com class adsbygoogle no body como manuais)
            const adIndices = [];
            allElements.forEach((elem, index) => {
                const tag = elem.prop('tagName').toLowerCase();
                if (tag === 'ins' && elem.attr('class') && elem.attr('class').includes('adsbygoogle')) {
                    adIndices.push(index);
                } else if (tag === 'script' && elem.attr('src') && elem.attr('src').includes('adsbygoogle')) {
                    // Apenas o primeiro (no head) é automático
                    if (adIndices.length === 0) {
                        adIndices.push(index);
                    }
                }
            });
            // Verificar presença de anúncios
            if (adIndices.length === 0) {
                issues.push('Faltando anúncios (adsbygoogle)');
            } else {
                // O primeiro anúncio é automático (no head), os demais manuais no body
                // Verificar distância mínima de 350px (18 linhas a 20px) entre anúncios manuais
                const manualAdIndices = adIndices.slice(1);
                for (let i = 1; i < manualAdIndices.length; i++) {
                    const prevIndex = manualAdIndices[i - 1];
                    const currIndex = manualAdIndices[i];
                    // Contar elementos entre os anúncios (excluindo os anúncios)
                    const elementsBetweenCount = currIndex - prevIndex - 1;
                    let estimatedLines = 0;
                    for (let j = prevIndex + 1; j < currIndex; j++) {
                        const elem = allElements[j];
                        const tag = elem.prop('tagName').toLowerCase();
                        const classes = elem.attr('class') || '';
                        if (tag === 'p') {
                            estimatedLines += 3.5; // média 3-4
                        } else if (['h2', 'h3', 'h4'].includes(tag)) {
                            estimatedLines += 4;
                        } else if (tag === 'table') {
                            estimatedLines += 8; // média 6-10
                        } else if (tag === 'figure') {
                            if (classes.includes('img-banner')) {
                                estimatedLines += 14;
                            } else if (classes.includes('img-review')) {
                                estimatedLines += 12.5; // 250px estimados (12.5 linhas a 20px)
                            } else {
                                estimatedLines += 9; // média 6-12
                            }
                        } else if (tag === 'li') {
                            estimatedLines += 2; // 2 linhas
                        } else if (tag === 'div' && elem.attr('id') === 'mysterious-island-content') {
                            estimatedLines += 17.55; // 351px estimados (17.55 linhas a 20px) para espaço de anúncio
                        } else {
                            estimatedLines += 1; // outros elementos
                        }
                    }
                    if (estimatedLines < 18) { // Menos de 350px estimados (18 linhas a 20px)
                        issues.push(`Anúncio manual ${i} está muito próximo do anterior (menos de 350px estimados, ${estimatedLines.toFixed(1)} linhas entre anúncios)`);
                    }
                }
            }
        }

        // Verificar Google Tag Manager
        const gtmScripts = $('script[src*="googletagmanager.com"]');
        if (gtmScripts.length === 0) {
            issues.push('Faltando: Google Tag Manager (https://www.googletagmanager.com/)');
        }

    } catch (e) {
        issues.push(`Erro ao processar arquivo: ${e.message}`);
    }
    return issues;
}

function checkJsFile(filePath) {
    const issues = [];
    
    // Pular arquivos de sistema/verificação
    if (filePath.includes('html_checker') || filePath.includes('node_modules')) {
        return issues;
    }
    
    try {
        const content = fs.readFileSync(filePath, 'utf-8');
        
        // Arquivos específicos para verificação de links e imagens
        const specificFiles = [
            'hero-wars-alliance/menu-hwa/calendar-hwa-data.js',
            'hero-wars-dominion-era/menu/calendar-hwde-data.js',
            'hero-wars-dominion-era/home/hwde-carousel-menu.js'
        ];
        const isSpecificFile = specificFiles.some(specific => filePath.includes(specific));
        const relativeFile = path.relative(ROOT_DIR, filePath).split(path.sep).join('/');
        const isAllianceCalendar = relativeFile === 'hero-wars-alliance/menu-hwa/calendar-hwa-data.js';
        // The weekly entries store paths relative to the image directory.
        const weeklyImagePrefix = isAllianceCalendar
            ? content.match(/\bimage\s*:\s*['"]([^'"]+)['"]\s*\+\s*week\.image\b/)?.[1]
            : undefined;
        
        if (isSpecificFile) {
            // Verificações específicas para links e imagens
            const linkPattern = /["']([^"']*\.html?)["']/g;  // Capturar qualquer string terminando com .html
            const imagePattern = /(?:image|src\d*)\s*:\s*["']([^"']+)["']/g;
            
            let match;
            
            // Verificar links (qualquer string terminando com .html)
            while ((match = linkPattern.exec(content)) !== null) {
                const link = match[1];
                if (link && link.trim() !== '' && link.endsWith('.html') && !link.startsWith('../../') && !link.startsWith('https://')) {
                    issues.push(`Link inválido (deve começar com "../../" ou "https://"): ${link}`);
                }
            }
            
            // Verificar imagens
            while (!isAllianceCalendar && (match = imagePattern.exec(content)) !== null) {
                const img = match[1];
                if (img && img.trim() !== '' && 
                    !img.startsWith('../../') &&
                    !img.startsWith('/hero-wars-alliance') &&
                    !img.startsWith('/hero-wars-dominion-era')) {
                    issues.push(`Imagem inválida (deve começar com "../../"): ${img}`);
                }
            }
        }
        
        // Verificar imagens em todos os arquivos JS
        const imagePatternAll = /(?:image|src\d*)\s*:\s*["']([^"']+)["']/g;
        let matchImg;
        while ((matchImg = imagePatternAll.exec(content)) !== null) {
            const img = matchImg[1];
            if (isAllianceCalendar && img && !/^https?:\/\//i.test(img)) {
                if (img === weeklyImagePrefix && /^\s*\+\s*week\.image\b/.test(content.slice(imagePatternAll.lastIndex))) {
                    continue;
                }
                const imagePath = decodeURIComponent(img.split('#')[0].split('?')[0]);
                const fullPath = imagePath.startsWith('/')
                    ? path.resolve(ROOT_DIR, imagePath.slice(1))
                    : path.resolve(path.dirname(filePath), weeklyImagePrefix && !imagePath.startsWith('.') ? weeklyImagePrefix + imagePath : imagePath);
                if (!fs.existsSync(fullPath) || !fs.statSync(fullPath).isFile()) {
                    issues.push(`Imagem quebrada: ${img}`);
                }
                continue;
            }
            if (img && img.trim() !== '' && 
                !img.startsWith('../../') && !img.startsWith('http') &&
                !img.startsWith('/hero-wars-alliance') &&
                !img.startsWith('/hero-wars-dominion-era')) {
                issues.push(`Imagem inválida (deve começar com "../../" ou "http"): ${img}`);
            }
        }
        
        // Procurar por padrões de links nos arquivos de dados JS
        // Padrão: en: "../../caminho/arquivo.html"
        const linkPattern = /\b(en|pt|de|es|fr|ja|ru|ko|pl):\s*"([^"]+)"/g;
        let match;
        
        while ((match = linkPattern.exec(content)) !== null) {
            const lang = match[1];
            const link = match[2];
            
            // Pular links vazios ou que não parecem caminhos
            if (!link || link.trim() === '' || !link.includes('/') && !link.startsWith('../') && !link.startsWith('./') && !link.startsWith('/')) {
                continue;
            }
            
            // Resolver caminho relativo
            const dir = path.dirname(filePath);
            const linkPath = decodeURIComponent(link.split('#')[0].split('?')[0]);
            if (!linkPath) {
                continue;
            }
            let resolvedPath;
            
            if (link.startsWith('../') || link.startsWith('./') || (!link.startsWith('http') && !link.startsWith('/'))) {
                // Caminho relativo
                resolvedPath = path.resolve(dir, linkPath);
            } else if (link.startsWith('/')) {
                // Caminho absoluto do site
                resolvedPath = path.join(ROOT_DIR, linkPath.substring(1));
            } else {
                // URL externa ou outro formato - pular verificação
                continue;
            }
            
            // Verificar se o arquivo existe
            if (!fs.existsSync(resolvedPath)) {
                issues.push(`Link quebrado (${lang}): ${link} (arquivo não encontrado: ${resolvedPath})`);
            }
        }
        
    } catch (error) {
        issues.push(`Erro ao ler arquivo: ${error.message}`);
    }
    
    return issues;
}

function main() {
    console.log('Iniciando verificação...');
    const files = findFiles(ROOT_DIR);
    console.log(`Encontrados ${files.length} arquivos.`);
    const report = {};
    files.forEach(filePath => {
        const issues = [];
        
        if (filePath.endsWith('.html')) {
            issues.push(...checkFile(filePath));
        } else if (filePath.endsWith('.js')) {
            issues.push(...checkJsFile(filePath));
        }
        
        if (issues.length) {
            const relativePath = path.relative(ROOT_DIR, filePath);
            report[relativePath] = issues;
        }
    });

    if (Object.keys(report).length) {
        console.log('Relatório de Problemas:');
        Object.entries(report).forEach(([file, issues]) => {
            console.log(`\nArquivo: ${file}`);
            issues.forEach(issue => console.log(`  - ${issue}`));
        });
    } else {
        console.log('Nenhum problema encontrado!');
    }
}

main();
