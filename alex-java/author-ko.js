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
alt="Alexandre Domingos - 블로그 작성자"
loading="lazy">

<div class="author-text">

<h3>작성자 소개</h3>

<p>
<strong>Alexandre Domingos</strong>는 공학 분야의 대학원 과정을 이수했으며 생산 관리자로 일합니다. 여가 시간에는 <a href="https://www.youtube.com/channel/UCVXIv4Movg3KAaPHVE7dstw" target="_blank" rel="noopener">
<strong>유튜버</strong></a>, <strong>블로거</strong>, <strong>웹마스터</strong>로 활동하는 곳은 <a href="https://alexandregames.com"><strong>Alexandre Games</strong></a>입니다.
</p>

<p>
5세부터 MSX, 마스터 시스템, 닌텐도 같은 고전 플랫폼과 오래된 286 PC로 게임을 즐겨 왔습니다. 2019년부터 커뮤니티를 위해 공략과 튜토리얼을 만들고 고급 전략을 소개하고 있습니다.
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
☕ 공략이 도움이 되었나요?
</div>

<p class="creator-text">
공략이 유용했다면 <strong>Alexandre Games</strong>에 커피 한 잔을 후원해 주세요.
</p>

<a href="https://ko-fi.com/alexandregamesoficial"
target="_blank"
rel="noopener"
class="creator-main-button">
커피 후원하기 ☕
</a>

<p class="creator-small">
여러분의 후원으로 사이트에 새 공략과 전략을 계속 소개할 수 있습니다.
</p>

</div>

`;



/* ==============================
CREATOR CODE HTML
================================ */

const creatorHTML = `

<div class="creator-support-box">

<div class="creator-header">
🎮 공략이 마음에 드시나요?
</div>

<p class="creator-text">
이 공략이 전투에서 승리하거나 실력을 높이는 데 도움이 되었다면 <strong>Alexandre Games</strong> 프로젝트 후원을 고려해 주세요.
</p>

<p class="creator-text">
Hero Wars 웹 상점에서 공식 크리에이터 코드를 사용하세요.
</p>

<div class="creator-code-box">
<span>크리에이터 코드</span>
ALEXANDREGAMES
</div>

<a href="https://hwa.nexters.com/c/ALEXANDREGAMES"
target="_blank"
rel="noopener"
class="creator-main-button">
공식 웹 상점 방문하기
</a>

<p class="creator-small">
이 코드를 사용하면 추가 비용 없이 커뮤니티를 위한 새 공략과 튜토리얼 제작을 도울 수 있습니다.
<br>
🔥 이미 50명 이상의 플레이어가 Alexandre Games를 후원했습니다!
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