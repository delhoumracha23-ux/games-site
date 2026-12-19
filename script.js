const gamesData = [
    {
        id: 1,
        title: "Counter-Strike: Condition Zero",
        category: ["low", "action"],
        specLabel: "أجهزة ضعيفة",
        size: "2.5 GB",
        image: "https://unsplash.com",
        shortDesc: "لعبة تصويب تكتيكية كلاسيكية تدعم اللعب الفردي ضد البوتات بدون إنترنت.",
        fullDesc: "تعتبر من أفضل ألعاب التصويب الخفيفة التي تركز على المهام التكتيكية واقتحام المباني وإنقاذ الرهائن، وتعمل بسلاسة تامة على أضعف الحواسيب.",
        cpu: "Intel Pentium 4 أو ما يعادله",
        ram: "1 GB RAM",
        gpu: "كرت شاشة مدمج 128 MB",
        officialLink: "https://steampowered.com"
    },
    {
        id: 2,
        title: "SWAT 4: Gold Edition",
        category: ["low", "action"],
        specLabel: "أجهزة ضعيفة",
        size: "3.2 GB",
        image: "https://unsplash.com",
        shortDesc: "قُد فرقة قوات خاصة لاقتحام المنازل والمنشآت وتنفيذ مهام إنقاذ عالية الدقة.",
        fullDesc: "تجربة تكتيكية واقعية بدون إنترنت تتيح لك التخطيط لاقتحام الغرف واستخدام القنابل الصوتية وإعطاء الأوامر لفريقك.",
        cpu: "Intel Pentium 4 2.4 GHz",
        ram: "2 GB RAM",
        gpu: "NVIDIA GeForce 6600 أو كرت مدمج حديث",
        officialLink: "https://gog.com"
    },
    {
        id: 3,
        title: "Rainbow Six Vegas 2",
        category: ["medium", "action"],
        specLabel: "أجهزة متوسطة",
        size: "7.0 GB",
        image: "https://unsplash.com",
        shortDesc: "أكشن وتكتيك من منظور الشخص الأول مع نظام تغطية واقتحام احترافي.",
        fullDesc: "تقدم اللعبة طور قصة كامل وتعاوني، مع إمكانية تخصيص الأسلحة والدروع وتنفيذ عمليات اقتحام منظمة.",
        cpu: "Intel Core 2 Duo 2.4 GHz",
        ram: "2 GB RAM",
        gpu: "256 MB DirectX 9.0c",
        officialLink: "https://steampowered.com"
    },
    {
        id: 4,
        title: "Grand Theft Auto V",
        category: ["medium", "action"],
        specLabel: "أجهزة متوسطة",
        size: "72 GB",
        image: "https://unsplash.com",
        shortDesc: "عالم مفتوح ضخم ومهام متنوعة وقصة مشوقة لثلاث شخصيات.",
        fullDesc: "واحدة من أشهر ألعاب العالم المفتوح على الإطلاق، توفر حرية كاملة في استكشاف المدينة وقيادة السيارات وتنفيذ المهام.",
        cpu: "Intel Core i5 3470 @ 3.2GHz",
        ram: "8 GB RAM",
        gpu: "NVIDIA GTX 660 2GB",
        officialLink: "https://steampowered.com"
    }
];

const gamesGrid = document.getElementById('gamesGrid');
const modal = document.getElementById('gameModal');
const modalBody = document.getElementById('modalBody');

function renderGames(list) {
    gamesGrid.innerHTML = '';
    if (list.length === 0) {
        gamesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center;">لا توجد ألعاب مطابقة لبحثك.</p>';
        return;
    }
    list.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <img src="${game.image}" alt="${game.title}" class="game-img">
            <div class="game-info">
                <div class="badges">
                    <span class="badge badge-spec">${game.specLabel}</span>
                    <span class="badge badge-size">${game.size}</span>
                </div>
                <h3 class="game-title">${game.title}</h3>
                <p class="game-desc">${game.shortDesc}</p>
                <button class="btn" onclick="openModal(${game.id})">عرض المتطلبات والرابط</button>
            </div>
        `;
        gamesGrid.appendChild(card);
    });
}

function filterGames(category, event) {
    if (event) event.preventDefault();
    document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
    if (event) event.target.classList.add('active');
    
    if (category === 'all') {
        renderGames(gamesData);
    } else {
        const filtered = gamesData.filter(g => g.category.includes(category));
        renderGames(filtered);
    }
}

function searchGames() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = gamesData.filter(g => 
        g.title.toLowerCase().includes(query) || 
        g.shortDesc.toLowerCase().includes(query)
    );
    renderGames(filtered);
}

function openModal(id) {
    const game = gamesData.find(g => g.id === id);
    modalBody.innerHTML = `
        <h2>${game.title}</h2>
        <p style="color:#94a3b8; margin-top:8px;">${game.fullDesc}</p>
        <div class="specs-box">
            <h4 style="margin-bottom:8px; color:#3b82f6;">متطلبات التشغيل:</h4>
            <p><strong>المعالج:</strong> ${game.cpu}</p>
            <p><strong>الذاكرة (RAM):</strong> ${game.ram}</p>
            <p><strong>كرت الشاشة:</strong> ${game.gpu}</p>
            <p><strong>مساحة التخزين:</strong> ${game.size}</p>
        </div>
        <a href="${game.officialLink}" target="_blank" class="btn" style="background-color:#10b981;">الانتقال لصفحة اللعبة الرسمية / الشراء</a>
    `;
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

window.onclick = function(e) {
    if (e.target === modal) closeModal();
}

renderGames(gamesData);
