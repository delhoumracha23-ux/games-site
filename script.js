const gamesData = [
    {
        id: 1,
        title: "Counter-Strike: Condition Zero",
        category: ["low", "action"],
        specLabel: "أجهزة ضعيفة",
        size: "2.5 GB",
        rating: "9.2",
        image: "https://steamstatic.com",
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
        rating: "9.4",
        image: "https://steamstatic.com",
        shortDesc: "قُد فرقة قوات خاصة لاقتحام المنازل والمنشآت وتنفيذ مهام إنقاذ عالية الدقة.",
        fullDesc: "تجربة تكتيكية واقعية بدون إنترنت تتيح لك التخطيط لاقتحام الغرف واستخدام القنابل الصوتية وإعطاء الأوامر لفريقك.",
        cpu: "Intel Pentium 4 2.4 GHz",
        ram: "2 GB RAM",
        gpu: "NVIDIA GeForce 6600 أو كرت مدمج",
        officialLink: "https://gog.com"
    },
    {
        id: 3,
        title: "Tom Clancy's Rainbow Six Vegas 2",
        category: ["medium", "action"],
        specLabel: "أجهزة متوسطة",
        size: "7.0 GB",
        rating: "8.9",
        image: "https://steamstatic.com",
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
        rating: "9.6",
        image: "https://steamstatic.com",
        shortDesc: "عالم مفتوح ضخم ومهام متنوعة وقصة مشوقة لثلاث شخصيات.",
        fullDesc: "واحدة من أشهر ألعاب العالم المفتوح على الإطلاق، توفر حرية كاملة في استكشاف المدينة وقيادة السيارات وتنفيذ المهام.",
        cpu: "Intel Core i5 3470 @ 3.2GHz",
        ram: "8 GB RAM",
        gpu: "NVIDIA GTX 660 2GB",
        officialLink: "https://steampowered.com"
    },
    {
        id: 5,
        title: "Left 4 Dead 2",
        category: ["low", "action"],
        specLabel: "أجهزة ضعيفة",
        size: "13 GB",
        rating: "9.5",
        image: "https://steamstatic.com",
        shortDesc: "أكشن وبقاء جماعي أو فردي سريع الإيقاع يعمل بسلاسة على الأجهزة المتواضعة.",
        fullDesc: "تتيح لك خوض حملات مثيرة للنجاة مع فريقك أو ضد الذكاء الاصطناعي مع تنوع كبير في الأسلحة والخرائط.",
        cpu: "Pentium 4 3.0GHz",
        ram: "2 GB RAM",
        gpu: "128 MB Shader model 2.0",
        officialLink: "https://steampowered.com"
    },
    {
        id: 6,
        title: "Euro Truck Simulator 2",
        category: ["low", "medium"],
        specLabel: "أجهزة ضعيفة/متوسطة",
        size: "12 GB",
        rating: "9.3",
        image: "https://steamstatic.com",
        shortDesc: "محاكاة واقعية لقيادة الشاحنات عبر مدن أوروبا وبناء شركتك الخاصة.",
        fullDesc: "استمتع بتجربة قيادة هادئة وممتعة مع إمكانية تعديل الشاحنات وتطوير مهاراتك بدون الحاجة لاتصال دائم بالإنترنت.",
        cpu: "Dual core CPU 2.4 GHz",
        ram: "4 GB RAM",
        gpu: "GeForce GTS 450 أو ما يعادله",
        officialLink: "https://steampowered.com"
    }
];

const gamesGrid = document.getElementById('gamesGrid');
const modal = document.getElementById('gameModal');
const modalBody = document.getElementById('modalBody');

function renderGames(list) {
    gamesGrid.innerHTML = '';
    if (list.length === 0) {
        gamesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 40px; color: #9ca3af;">لا توجد ألعاب مطابقة لبحثك حالياً.</p>';
        return;
    }
    list.forEach(game => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <div class="img-wrapper">
                <span class="rating-badge">⭐ ${game.rating}</span>
                <img src="${game.image}" alt="${game.title}" class="game-img" loading="lazy">
            </div>
            <div class="game-info">
                <div class="badges">
                    <span class="badge badge-spec">${game.specLabel}</span>
                    <span class="badge badge-size">💾 ${game.size}</span>
                </div>
                <h3 class="game-title">${game.title}</h3>
                <p class="game-desc">${game.shortDesc}</p>
                <button class="btn" onclick="openModal(${game.id})">التفاصيل ومتطلبات التشغيل</button>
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
        <img src="${game.image}" alt="${game.title}" style="width:100%; height:200px; object-fit:cover; border-radius:12px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
            <h2>${game.title}</h2>
            <span style="color:#f59e0b; font-weight:bold;">⭐ ${game.rating} / 10</span>
        </div>
        <p style="color:#9ca3af; margin-top:10px; font-size:0.95rem;">${game.fullDesc}</p>
        <div class="specs-box">
            <h4>⚙️ الحد الأدنى لمتطلبات التشغيل:</h4>
            <p><strong>المعالج:</strong> ${game.cpu}</p>
            <p><strong>الذاكرة (RAM):</strong> ${game.ram}</p>
            <p><strong>كرت الشاشة:</strong> ${game.gpu}</p>
            <p><strong>المساحة المطلوبة:</strong> ${game.size}</p>
        </div>
        <a href="${game.officialLink}" target="_blank" class="btn" style="background: linear-gradient(135deg, #10b981, #059669);">الانتقال لصفحة اللعبة الرسمية / الشراء</a>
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
