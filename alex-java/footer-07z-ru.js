// Script to inject English footer content
document.addEventListener("DOMContentLoaded", function () {
    // 1. Add section title
    const socialLinksContainer = document.getElementById("social-links");
    const socialTitle = document.createElement("h2");
    socialTitle.textContent = "Подписывайтесь на Alexandre Games";
    socialTitle.classList.add("social-title"); // Add class for center alignment
    socialLinksContainer.appendChild(socialTitle);

    // 2. Add social media links
    const socialLinksData = [
        {
            href: "https://www.youtube.com/channel/UCVXIv4Movg3KAaPHVE7dstw",
            src: "https://alexandregames.com/imagens/youtube-black.webp",
            alt: "Alexandre Games Alliance",
            title: "Alexandre Games Alliance"
        },
        {
            href: "https://www.youtube.com/channel/UCtzRcfrI2dlPB9gEN4h92Zg",
            src: "https://alexandregames.com/imagens/youtube-black.webp",
            alt: "Alexandre Games Dominion",
            title: "Alexandre Games Dominion"
        },
        {
            href: "http://facebook.com/profile.php?id=100093242163291",
            src: "https://alexandregames.com/imagens/facebookblack.webp",
            alt: "Alexandre Games Facebook",
            title: "Alexandre Games Facebook"
        },
        
        {
            href: "https://discord.gg/37BRnhBv6r",
            src: "https://alexandregames.com/imagens/discord-black.webp",
            alt: "Alexandre Games Discord",
            title: "Присоединяйтесь к сообществу в Discord"
        },
        
        {
            href: "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY",
            src: "https://alexandregames.com/imagens/logo-whatsapp.webp",
            alt: "Alexandre Games WhatsApp",
            title: "Присоединяйтесь к сообществу в WhatsApp"
        }
    ];

    socialLinksData.forEach(link => {
        const a = document.createElement("a");
        a.href = link.href;
        a.title = link.title;
        const img = document.createElement("img");
        img.src = link.src;
        img.alt = link.alt;
        a.appendChild(img);
        socialLinksContainer.appendChild(a);
    });

    // 3. Add navigation links
    const navLinksData = [
        { href: "https://alexandregames.com/Documentos/about.html", text: "О нас" },
        { href: "https://alexandregames.com/Documentos/Contact.html", text: "Контакты" },
        { href: "https://alexandregames.com/Documentos/disclaimer.html", text: "Отказ от ответственности" },
        { href: "https://alexandregames.com/Documentos/PrivacyPolicy.html", text: "Политика конфиденциальности" },
        { href: "https://alexandregames.com/Documentos/TermsofUse.html", text: "Условия использования" }
    ];

    const navigationLinksContainer = document.getElementById("navigation-links");
    navLinksData.forEach(link => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.text;
        li.appendChild(a);
        navigationLinksContainer.appendChild(li);
    });

    // 4. Add copyright
    const footerMessage = document.getElementById("message");
const messageText = document.createTextNode("©2023-2026 Блог Alexandre Games - CNPJ 60.473.728/0001-62");
footerMessage.appendChild(messageText);

// Adiciona quebra de linha
const brEn = document.createElement("br");
footerMessage.appendChild(brEn);

const nicheTextEn = document.createTextNode("Все материалы о Hero Wars (Alliance и Dominion Era), Mobile Legends и Roblox защищены авторским правом. Воспроизведение или перевод без разрешения запрещены.");
footerMessage.appendChild(nicheTextEn);});
