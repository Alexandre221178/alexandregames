document.addEventListener("DOMContentLoaded", function () {

const container = document.getElementById("author-alexandre-games");
if (!container) return;

const path = window.location.pathname;


/* ==============================
INJECT CSS
================================ */

if (!document.getElementById("alex-author-style")) {

const style = document.createElement("style");
style.id = "alex-author-style";

style.textContent = `

.about-author{
display:flex;
gap:15px;
margin:40px 0 25px;
padding:20px;
border:1px solid #e5e5e5;
border-radius:8px;
background:#fafafa;
align-items:flex-start;
}

.about-author img{
width:90px;
height:90px;
border-radius:50%;
object-fit:cover;
}

.author-text h3{
margin-top:0;
font-size:18px;
}

.author-text p{
margin-bottom:10px;
font-size:16px;
line-height:1.5;
}

/* creator box */

.creator-support-box{
margin:30px 0;
padding:25px;
border-radius:10px;
background:linear-gradient(135deg,#1e293b,#111827);
color:#ffffff;
text-align:center;
box-shadow:0 6px 20px rgba(0,0,0,0.25);
}

.creator-support-box p,
.creator-support-box strong,
.creator-support-box span,
.creator-support-box a{
color:#ffffff;
}

.creator-header{
font-size:22px;
font-weight:700;
margin-bottom:10px;
}

.creator-text{
font-size:17px;
margin-bottom:12px;
opacity:0.9;
color:white;
}

.creator-code-box{
background:white;
color:#d32f2f;
display:inline-block;
padding:10px 18px;
border-radius:8px;
margin:12px 0;
font-size:18px;
font-weight:700;
}

.creator-code-box span{
display:block;
font-size:16px;
color:#444;
font-weight:500;
}

.creator-main-button{
display:inline-block;
margin-top:12px;
padding:12px 24px;
background:#ff3b3b;
color:white;
text-decoration:none;
border-radius:8px;
font-weight:700;
font-size:15px;
transition:0.2s;
}

.creator-main-button:hover{
background:#ff1f1f;
transform:scale(1.05);
}

.creator-small{
font-size:16px;
margin-top:10px;
opacity:0.8;
}

`;

document.head.appendChild(style);

}


/* ==============================
AUTHOR HTML
================================ */

const authorHTML = `

<div class="about-author">

<img src="/imagens/alexandre-domingos.webp"
alt="Alexandre Domingos - автор блога"
loading="lazy">

<div class="author-text">

<h3>Об авторе</h3>

<p>
<strong>Alexandre Domingos</strong> получил дополнительное образование в области инженерии после окончания вуза и работает руководителем производства. В свободное время он ведёт <a href="https://www.youtube.com/channel/UCVXIv4Movg3KAaPHVE7dstw" target="_blank" rel="noopener">
<strong>канал на YouTube</strong></a> и <strong>блог</strong>, а также работает <strong>веб-мастером</strong> на сайте <a href="https://alexandregames.com"><strong>Alexandre Games</strong></a>.
</p>

<p>
Он увлекается играми с 5 лет и начинал с классических платформ MSX, Master System, Nintendo и даже старого ПК 286. С 2019 года он готовит для сообщества гайды, обучающие материалы и продвинутые стратегии.
</p>

</div>

</div>

`;

/* ==============================
GIVE ME a Coffee HTML FOR HERO WARS: DOMINION ERA
================================ */
const coffeeHTML = `

<div class="creator-support-box">

<div class="creator-header">
☕ Понравился гайд?
</div>

<p class="creator-text">
Если гайд был полезен, поддержите <strong>Alexandre Games</strong> чашкой кофе.
</p>

<a href="https://ko-fi.com/alexandregamesoficial"
target="_blank"
rel="noopener"
class="creator-main-button">
Угостить кофе ☕
</a>

<p class="creator-small">
Благодаря вашей поддержке на сайте появляются новые гайды и стратегии.
</p>

</div>

`;



/* ==============================
CREATOR CODE HTML
================================ */

const creatorHTML = `

<div class="creator-support-box">

<div class="creator-header">
🎮 Вам нравится гайд?
</div>

<p class="creator-text">
Если гайд помог вам выиграть сражения или улучшить свою игру, подумайте о поддержке проекта <strong>Alexandre Games</strong>.
</p>

<p class="creator-text">
Используйте официальный код автора в веб-магазине Hero Wars:
</p>

<div class="creator-code-box">
<span>Код автора</span>
ALEXANDREGAMES
</div>

<a href="https://hwa.nexters.com/c/ALEXANDREGAMES"
target="_blank"
rel="noopener"
class="creator-main-button">
Перейти в официальный веб-магазин
</a>

<p class="creator-small">
Используя код, вы помогаете создавать новые гайды и обучающие материалы для сообщества без дополнительных затрат.
<br>
🔥 Более 50 игроков уже поддержали Alexandre Games!
</p>

</div>

`;


/* ==============================
INSERT AUTHOR
================================ */

container.innerHTML = authorHTML;


/* ==============================
INSERT CREATOR CODE (Hero Wars Alliance only)
================================ */

if (path.includes("hero-wars-alliance")) {
container.innerHTML += creatorHTML;
}

if (path.includes("hero-wars-dominion-era")) {
container.innerHTML += coffeeHTML;
}

});