// Script to inject English footer content
document.addEventListener("DOMContentLoaded", function () {
    // 1. Add section title
    const socialLinksContainer = document.getElementById("social-links");
    const socialTitle = document.createElement("h2");
    socialTitle.textContent = "Alexandre Games 팔로우하기";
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
            title: "Discord 커뮤니티 가입하기"
        },
        
        {
            href: "https://chat.whatsapp.com/Ls6TKVfqscx87WkugvfQOY",
            src: "https://alexandregames.com/imagens/logo-whatsapp.webp",
            alt: "Alexandre Games WhatsApp",
            title: "WhatsApp 커뮤니티 가입하기"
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
        { href: "https://alexandregames.com/Documentos/about.html", text: "사이트 소개" },
        { href: "https://alexandregames.com/Documentos/Contact.html", text: "문의" },
        { href: "https://alexandregames.com/Documentos/disclaimer.html", text: "면책 조항" },
        { href: "https://alexandregames.com/Documentos/PrivacyPolicy.html", text: "개인정보 처리방침" },
        { href: "https://alexandregames.com/Documentos/TermsofUse.html", text: "이용약관" }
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
const messageText = document.createTextNode("©2023-2026 Alexandre Games 블로그 - CNPJ 60.473.728/0001-62");
footerMessage.appendChild(messageText);

// Adiciona quebra de linha
const brEn = document.createElement("br");
footerMessage.appendChild(brEn);

const nicheTextEn = document.createTextNode("Hero Wars(Alliance 및 Dominion Era), Mobile Legends, Roblox에 관한 모든 콘텐츠는 저작권 보호를 받습니다. 무단 복제 및 번역을 금지합니다.");
footerMessage.appendChild(nicheTextEn);});
