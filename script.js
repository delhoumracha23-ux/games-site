let allGames = [];
const gamesGrid = document.getElementById('gamesGrid');
const loader = document.getElementById('loader');
const modal = document.getElementById('gameModal');
const modalBody = document.getElementById('modalBody');

async function fetchGames(category = 'all') {
    loader.style.display = 'block';
    gamesGrid.innerHTML = '';
    
    const baseApi = 'https://freetogame.com';
    const apiUrl = category === 'all' ? baseApi : `${baseApi}?category=${category}`;
    const proxyUrl = `https://allorigins.win{encodeURIComponent(apiUrl)}`;

    try {
        const response = await fetch(proxyUrl);
        const data = await response.json();
        allGames = JSON.parse(data.contents);
        loader.style.display = 'none';
        renderGames(allGames.slice(0, 36));
    } catch (error) {
        loader.innerHTML = 'تعذر الاتصال بالسيرفر، يرجى تحديث الصفحة.';
        console.error(error);
    }
}

function renderGames(list) {
    gamesGrid.innerHTML = '';
    if (list.length === 0) {
        gamesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 40px;">لا توجد ألعاب مطابقة لبحثك.</p>';
        return;
    }
    list.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <div class="img-wrapper">
                <span class="genre-badge">${game.genre}</span>
                <img src="${game.thumbnail}" alt="${game.title}" class="game-img" loading="lazy">
            </div>
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-desc">${game.short_description}</p>
                <button class="btn" onclick="openGameDetails(${game.id})">عرض التفاصيل والتحميل</button>
            </div>
        `;
        gamesGrid.appendChild(card);
    });
}

function loadGamesByCategory(category, event) {
    if (event) event.preventDefault();
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    if (event) event.target.classList.add('active');
    fetchGames(category);
}

function searchGames() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allGames.filter(g => 
        g.title.toLowerCase().includes(query) || 
        g.genre.toLowerCase().includes(query)
    );
    renderGames(filtered.slice(0, 36));
}

async function openGameDetails(id) {
    modal.style.display = 'flex';
    modalBody.innerHTML = '<p style="text-align:center; padding:30px;">جاري جلب متطلبات التشغيل... ⏳</p>';
    
    const detailUrl = `https://freetogame.com{id}`;
    const proxyUrl = `https://allorigins.win{encodeURIComponent(detailUrl)}`;

    try {
        const response = await fetch(proxyUrl);
        const data = await response.json();
        const game = JSON.parse(data.contents);
        const req = game.minimum_system_requirements || {};

        modalBody.innerHTML = `
            <img src="${game.thumbnail}" alt="${game.title}" style="width:100%; height:200px; object-fit:cover; border-radius:12px; margin-bottom:15px;">
            <h2>${game.title}</h2>
            <p style="color:#60a5fa; font-size:0.85rem; margin-bottom:10px;">المطور: ${game.developer} | تاريخ الإصدار: ${game.release_date}</p>
            <p style="color:#9ca3af; font-size:0.92rem; line-height:1.6;">${game.description}</p>
            
            <div class="specs-box">
                <h4 style="color:#10b981; margin-bottom:8px;">⚙️ الحد الأدنى لمتطلبات التشغيل (PC):</h4>
                <p><strong>نظام التشغيل:</strong> ${req.os || 'Windows 7/10/11'}</p>
                <p><strong>المعالج:</strong> ${req.processor || 'غير محدد'}</p>
                <p><strong>الذاكرة (RAM):</strong> ${req.memory || 'غير محدد'}</p>
                <p><strong>كرت الشاشة:</strong> ${req.graphics || 'غير محدد'}</p>
                <p><strong>المساحة المطلوبة:</strong> ${req.storage || 'غير محدد'}</p>
            </div>
            
            <a href="${game.game_url}" target="_blank" class="btn" style="background: linear-gradient(135deg, #10b981, #059669);">
                ⬇️ تحميل / لعب مجاناً من الموقع الرسمي
            </a>
        `;
    } catch (error) {
        modalBody.innerHTML = '<p style="text-align:center; color:#ef4444;">تعذر تحميل تفاصيل اللعبة حالياً.</p>';
    }
}

function closeModal() {
    modal.style.display = 'none';
}

window.onclick = function(e) {
    if (e.target === modal) closeModal();
}

fetchGames('all');
