const steamCdn = "https://shared.fastly." + ["steamstatic", "com"].join(".") + "/store_item_assets/steam/apps/";
const steamStore = "https://store." + ["steampowered", "com"].join(".") + "/app/";
const gamesDatabase = [
    { id: 1, title: "Counter-Strike 2 (مجانية للتحميل)", mode: "pc", category: ["pc-pro", "action"], badge: "مجانية 100% • PC", image: steamCdn + "730/header.jpg", desc: "أشهر لعبة تصويب تكتيكية جماعية في العالم، متاحة للتحميل واللعب مجاناً بالكامل عبر Steam.", cpu: "Intel Core i5-750 أو ما يعادله", ram: "8 GB RAM", gpu: "كرت شاشة 1GB DirectX 11", link: steamStore + "730/" },
    { id: 2, title: "لعبة إكس أو الذكية (العب الآن)", mode: "builtin-xo", category: ["browser"], badge: "⚡ العب أونلاين فوراً", image: steamCdn + "1211980/header.jpg", desc: "تحدَّ الذكاء الاصطناعي في لعبة X-O السريعة مباشرة داخل موقعك بدون أي تحميل." },
    { id: 3, title: "Brawlhalla (أكشن خفيفة ومجانية)", mode: "pc", category: ["pc-low", "action"], badge: "PC خفيفة • مجانية", image: steamCdn + "291550/header.jpg", desc: "لعبة قتال ومغامرات ممتعة جداً بحجم صغير (1 GB فقط)، تعمل بسلاسة على أضعف الحواسيب.", cpu: "Intel Core 2 Duo", ram: "2 GB RAM", gpu: "أي كرت شاشة مدمج", link: steamStore + "291550/" },
    { id: 4, title: "لعبة الثعبان الكلاسيكية (العب الآن)", mode: "builtin-snake", category: ["browser"], badge: "⚡ العب أونلاين فوراً", image: steamCdn + "1145360/header.jpg", desc: "اجمع النقاط وكبّر الثعبان دون الاصطدام بالجدران باستخدام أسهم لوحة المفاتيح." },
    { id: 5, title: "Team Fortress 2 (مجانية بالكامل)", mode: "pc", category: ["pc-low", "action"], badge: "PC خفيفة • مجانية", image: steamCdn + "440/header.jpg", desc: "أكشن وتصويب جماعي بأسلوب كرتوني ممتع وشخصيات متنوعة، تعمل على الأجهزة الضعيفة والمتوسطة.", cpu: "Pentium 4 3.0GHz", ram: "1 GB RAM", gpu: "DirectX 8.1 أو أحدث", link: steamStore + "440/" },
    { id: 6, title: "Trackmania Nations Forever (سباقات)", mode: "pc", category: ["pc-low", "racing"], badge: "PC خفيفة • مجانية", image: steamCdn + "11020/header.jpg", desc: "سباقات سيارات سريعة ومضامير بهلوانية مشوقة، مجانية 100% وخفيفة جداً على الحاسوب.", cpu: "Pentium IV 1.6GHz", ram: "512 MB RAM", gpu: "كرت شاشة 64 MB", link: steamStore + "11020/" },
    { id: 7, title: "Unturned (بقاء وعالم مفتوح)", mode: "pc", category: ["pc-low", "action"], badge: "PC خفيفة • مجانية", image: steamCdn + "304930/header.jpg", desc: "لعبة بقاء في عالم مفتوح وبناء قواعد ومواجهة الزومبي، مجانية وخفيفة على الأجهزة.", cpu: "Intel Core 2 Duo 2.0 GHz", ram: "4 GB RAM", gpu: "كرت شاشة مدمج حديث", link: steamStore + "304930/" },
    { id: 8, title: "Apex Legends (باتل رويال مجانية)", mode: "pc", category: ["pc-pro", "action"], badge: "PC قوية • مجانية", image: steamCdn + "1172470/header.jpg", desc: "معارك باتل رويال سريعة وأبطال بقدرات خارقة، متاحة للتحميل مجاناً بالكامل.", cpu: "Intel Core i3-6300 3.8GHz", ram: "6 GB RAM", gpu: "NVIDIA GeForce GT 640", link: steamStore + "1172470/" }
];
const grid = document.getElementById('gamesGrid');
const countPill = document.getElementById('gamesCount');
const modal = document.getElementById('gameModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
let snakeInterval = null;
function renderGames(list) {
    grid.innerHTML = '';
    countPill.textContent = list.length + ' لعبة';
    if (list.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; padding:40px; color:#c8b6ad;">لم يتم العثور على ألعاب مطابقة.</p>';
        return;
    }
    list.forEach(function(game) {
        const isBrowser = game.mode.startsWith('builtin');
        const card = document.createElement('div');
        card.className = 'game-card';
        card.onclick = function() { openGameModal(game.id); };
        card.innerHTML = '<div class="card-thumb"><span class="type-badge ' + (isBrowser ? 'badge-play' : 'badge-pc') + '">' + game.badge + '</span><img src="' + game.image + '" alt="' + game.title + '" loading="lazy"></div><div class="card-body"><h4>' + game.title + '</h4><p>' + game.desc + '</p><button class="card-btn">' + (isBrowser ? '▶️ ابدأ اللعب الآن' : '⬇️ تحميل مجاني من المتجر الرسمي') + '</button></div>';
        grid.appendChild(card);
    });
}
function filterGames(category, event) {
    if (event) event.preventDefault();
    document.querySelectorAll('.nav-links a').forEach(function(a) { a.classList.remove('active'); });
    if (event && event.target.tagName === 'A') event.target.classList.add('active');
    renderGames(category === 'all' ? gamesDatabase : gamesDatabase.filter(function(g) { return g.category.includes(category); }));
}
function searchGames() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    renderGames(gamesDatabase.filter(function(g) { return g.title.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q); }));
}
function openGameModal(id) {
    const game = gamesDatabase.find(function(g) { return g.id === id; });
    modalTitle.textContent = game.title;
    clearInterval(snakeInterval);
    if (game.mode === 'builtin-xo') { startXOGame(); }
    else if (game.mode === 'builtin-snake') { startSnakeGame(); }
    else {
        modalBody.innerHTML = '<img src="' + game.image + '" style="width:100%; height:210px; object-fit:cover; border-radius:14px; margin-bottom:15px;"><p style="color:#f3e8e2; margin-bottom:15px;">' + game.desc + '</p><div class="specs-grid"><div><strong>المعالج:</strong> ' + game.cpu + '</div><div><strong>الذاكرة:</strong> ' + game.ram + '</div><div><strong>كرت الشاشة:</strong> ' + game.gpu + '</div><div><strong>الحالة:</strong> ' + game.badge + '</div></div><a href="' + game.link + '" target="_blank" class="download-btn">⬇️ الانتقال لصفحة التحميل المجاني الرسمي</a>';
    }
    modal.style.display = 'flex';
}
function startXOGame() {
    let board = ["", "", "", "", "", "", "", "", ""];
    let gameOver = false;
    modalBody.innerHTML = '<div style="text-align:center;"><p id="xoStatus" style="color:#c88a65; font-weight:bold; margin-bottom:15px; font-size:1.1rem;">دورك الآن (أنت X)</p><div id="xoBoard" style="display:grid; grid-template-columns:repeat(3, 95px); gap:10px; justify-content:center; margin-bottom:20px;"></div><button onclick="startXOGame()" class="download-btn" style="max-width:220px; margin:0 auto; border:none; cursor:pointer;">إعادة اللعب 🔄</button></div>';
    const boardEl = document.getElementById('xoBoard');
    const statusEl = document.getElementById('xoStatus');
    function checkWin(p) {
        return [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(function(w) { return w.every(function(i) { return board[i] === p; }); });
    }
    function draw() {
        boardEl.innerHTML = '';
        board.forEach(function(cell, idx) {
            const btn = document.createElement('button');
            btn.textContent = cell;
            btn.style.cssText = "height:95px; font-size:2.2rem; font-weight:bold; background:#1b1411; color:#f3e8e2; border:2px solid #c88a65; border-radius:12px; cursor:pointer;";
            btn.onclick = function() {
                if (board[idx] || gameOver) return;
                board[idx] = "X";
                if (checkWin("X")) { statusEl.textContent = "🎉 مبروك! لقد فزت!"; gameOver = true; draw(); return; }
                if (!board.includes("")) { statusEl.textContent = "🤝 تعادل!"; gameOver = true; draw(); return; }
                let empty = [];
                for (let i = 0; i < 9; i++) { if (board[i] === "") empty.push(i); }
                board[empty[Math.floor(Math.random() * empty.length)]] = "O";
                if (checkWin("O")) { statusEl.textContent = "🤖 فاز الكمبيوتر! حاول مرة أخرى"; gameOver = true; }
                draw();
            };
            boardEl.appendChild(btn);
        });
    }
    draw();
}
function startSnakeGame() {
    modalBody.innerHTML = '<div style="text-align:center;"><p style="color:#c88a65; font-weight:bold; margin-bottom:10px;">النقاط: <span id="snakeScore">0</span> | استخدم الأسهم ⬆️⬇️⬅️➡️ للتحرك</p><canvas id="snakeCanvas" width="360" height="360" style="background:#1b1411; border:2px solid #c88a65; border-radius:12px; max-width:100%;"></canvas><div style="margin-top:12px;"><button onclick="startSnakeGame()" class="download-btn" style="max-width:200px; margin:0 auto; border:none; cursor:pointer;">لعب مرة أخرى 🔄</button></div></div>';
    const ctx = document.getElementById('snakeCanvas').getContext('2d');
    const box = 18;
    let snake = [{x: 9 * box, y: 10 * box}];
    let food = {x: Math.floor(Math.random() * 19) * box, y: Math.floor(Math.random() * 19) * box};
    let dir = "RIGHT";
    let score = 0;
    document.onkeydown = function(e) {
        if (e.key === "ArrowLeft" && dir !== "RIGHT") dir = "LEFT";
        else if (e.key === "ArrowUp" && dir !== "DOWN") dir = "UP";
        else if (e.key === "ArrowRight" && dir !== "LEFT") dir = "RIGHT";
        else if (e.key === "ArrowDown" && dir !== "UP") dir = "DOWN";
    };
    snakeInterval = setInterval(function() {
        ctx.fillStyle = "#1b1411";
        ctx.fillRect(0, 0, 360, 360);
        for (let i = 0; i < snake.length; i++) {
            ctx.fillStyle = i === 0 ? "#c88a65" : "#7c3638";
            ctx.fillRect(snake[i].x, snake[i].y, box - 1, box - 1);
        }
        ctx.fillStyle = "#f3e8e2";
        ctx.fillRect(food.x, food.y, box - 1, box - 1);
        let snakeX = snake[0].x;
        let snakeY = snake[0].y;
        if (dir === "LEFT") snakeX -= box;
        if (dir === "UP") snakeY -= box;
        if (dir === "RIGHT") snakeX += box;
        if (dir === "DOWN") snakeY += box;
        if (snakeX === food.x && snakeY === food.y) {
            score += 10;
            document.getElementById('snakeScore').textContent = score;
            food = {x: Math.floor(Math.random() * 19) * box, y: Math.floor(Math.random() * 19) * box};
        } else { snake.pop(); }
        let newHead = {x: snakeX, y: snakeY};
let hitSelf = snake.some(function(s) { return s.x === newHead.x && s.y === newHead.y; });
if (snakeX < 0 || snakeY < 0 || snakeX >= 360 || snakeY >= 360 || hitSelf) {
clearInterval(snakeInterval);
ctx.fillStyle = "#f3e8e2";
ctx.font = "bold 22px Cairo";
ctx.fillText("انتهت اللعبة! النقاط: " + score, 75, 180);
return;
}
snake.unshift(newHead);
}, 120);
}
function closeModal() {
modal.style.display = 'none';
clearInterval(snakeInterval);
modalBody.innerHTML = '';
}
function openInfoModal(type, e) {
if (e) e.preventDefault();
modalTitle.textContent = type === 'privacy' ? 'سياسة الخصوصية' : type === 'terms' ? 'شروط الاستخدام' : 'إخلاء المسؤولية';
modalBody.innerHTML = type === 'privacy'
? 'نحن في RushaGames نحترم خصوصية زوارنا. يستخدم موقعنا ملفات تعريف الارتباط لعرض إعلانات ملائمة عبر شركاء الإعلانات، ولا نجمع أو نبيع أي بيانات شخصية.'
: type === 'terms'
? 'باستخدامك لمنصة RushaGames، فإنك توافق على استخدام الموقع لأغراض الترفيه الشخصي والمعلومات التقنية. جميع العلامات التجارية ملك لمطوريها الأصليين.'
: 'منصة RushaGames دليل تعريفي لألعاب المتصفح المجانية وألعاب الحاسوب الرسمية، ولا نستضيف أي ملفات مقرصنة على خوادمنا.';
modal.style.display = 'flex';
}
window.onclick = function(e) { if (e.target === modal) closeModal(); };
const bannerImg = document.querySelector('.banner-card img');
if (bannerImg) bannerImg.src = steamCdn + "730/header.jpg";
renderGames(gamesDatabase);
