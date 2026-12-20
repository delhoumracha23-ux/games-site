const steamCdn = "https://shared.fastly." + ["steamstatic", "com"].join(".") + "/store_item_assets/steam/apps/";
const gamesDatabase = [
    {
        id: 1,
        title: "Grand Theft Auto V",
        mode: "pc",
        category: ["pc-pro", "action"],
        badge: "تحميل PC • 72 GB",
        image: steamCdn + "271590/header.jpg",
        desc: "عالم مفتوح ضخم ومهام أكشن متنوعة وقصة مشوقة لثلاث شخصيات في مدينة لوس سانتوس.",
        cpu: "Intel Core i5 3470 @ 3.2GHz",
        ram: "8 GB RAM",
        gpu: "NVIDIA GTX 660 2GB",
        link: "https://steampowered.com"
    },
    {
        id: 2,
        title: "لعبة الشطرنج الذكية (العب الآن)",
        mode: "browser",
        category: ["browser"],
        badge: "⚡ العب أونلاين فوراً",
        image: steamCdn + "1211980/header.jpg",
        desc: "تحدَّ الذكاء الاصطناعي بمستويات صعوبة متعددة مباشرة في متصفحك بدون أي تحميل.",
        embedUrl: "https://chessbase.com"
    },
    {
        id: 3,
        title: "Counter-Strike: Condition Zero",
        mode: "pc",
        category: ["pc-low", "action"],
        badge: "PC خفيفة • 2.5 GB",
        image: steamCdn + "80/header.jpg",
        desc: "تصويب تكتيكي كلاسيكي بدون إنترنت ضد البوتات، يعمل بسلاسة على أضعف الأجهزة.",
        cpu: "Intel Pentium 4",
        ram: "1 GB RAM",
        gpu: "كرت شاشة مدمج 128 MB",
        link: "https://steampowered.com"
    },
    {
        id: 4,
        title: "لعبة الألغاز 2048 (العب الآن)",
        mode: "browser",
        category: ["browser"],
        badge: "⚡ العب أونلاين فوراً",
        image: steamCdn + "1145360/header.jpg",
        desc: "لعبة الأرقام والتركيز الشهيرة، ادمج المربعات المتشابهة للوصول إلى الرقم 2048.",
        embedUrl: "https://play2048.co"
    },
    {
        id: 5,
        title: "SWAT 4: Tactical Edition",
        mode: "pc",
        category: ["pc-low", "action"],
        badge: "PC خفيفة • 3.2 GB",
        image: steamCdn + "1144200/header.jpg",
        desc: "قُد فرقة قوات خاصة لاقتحام المباني وإنقاذ الرهائن بتكتيك واقعي بدون إنترنت.",
        cpu: "Pentium 4 2.4 GHz",
        ram: "2 GB RAM",
        gpu: "NVIDIA GeForce 6600 أو مدمج",
        link: "https://gog.com"
    },
    {
        id: 6,
        title: "Euro Truck Simulator 2",
        mode: "pc",
        category: ["pc-low", "racing"],
        badge: "PC متوسطة • 12 GB",
        image: steamCdn + "227300/header.jpg",
        desc: "محاكاة واقعية لقيادة الشاحنات عبر مدن أوروبا وبناء إمبراطورية النقل الخاصة بك.",
        cpu: "Dual Core CPU 2.4 GHz",
        ram: "4 GB RAM",
        gpu: "GeForce GTS 450",
        link: "https://steampowered.com"
    },
    {
        id: 7,
        title: "Left 4 Dead 2",
        mode: "pc",
        category: ["pc-low", "action"],
        badge: "PC خفيفة • 13 GB",
        image: steamCdn + "550/header.jpg",
        desc: "أكشن وبقاء سريع الإيقاع يدعم اللعب الفردي والجماعي مع أداء ممتاز على الأجهزة المتواضعة.",
        cpu: "Pentium 4 3.0GHz",
        ram: "2 GB RAM",
        gpu: "128 MB Shader model 2.0",
        link: "https://steampowered.com"
    },
    {
        id: 8,
        title: "Rainbow Six Vegas 2",
        mode: "pc",
        category: ["pc-low", "action"],
        badge: "PC خفيفة • 7.0 GB",
        image: steamCdn + "15120/header.jpg",
        desc: "مهام اقتحام وتغطية تكتيكية مع نظام تخصيص كامل للأسلحة والدروع.",
        cpu: "Intel Core 2 Duo 2.4 GHz",
        ram: "2 GB RAM",
        gpu: "256 MB DirectX 9.0c",
        link: "https://steampowered.com"
    }
];

const grid = document.getElementById('gamesGrid');
const countPill = document.getElementById('gamesCount');
const modal = document.getElementById('gameModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

function renderGames(list) {
    grid.innerHTML = '';
    countPill.textContent = `${list.length} لعبة`;
    
    if (list.length === 0) {
        grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; padding:40px; color:#c8b6ad;">لم يتم العثور على ألعاب مطابقة.</p>';
        return;
    }

    list.forEach(game => {
        const isBrowser = game.mode === 'browser';
        const card = document.createElement('div');
        card.className = 'game-card';
        card.onclick = () => openGameModal(game.id);
        card.innerHTML = `
            <div class="card-thumb">
                <span class="type-badge ${isBrowser ? 'badge-play' : 'badge-pc'}">${game.badge}</span>
                <img src="${game.image}" alt="${game.title}" loading="lazy">
            </div>
            <div class="card-body">
                <h4>${game.title}</h4>
                <p>${game.desc}</p>
                <button class="card-btn">${isBrowser ? '▶️ ابدأ اللعب الآن' : '⬇️ المتطلبات والتحميل'}</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterGames(category, event) {
    if (event) event.preventDefault();
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    if (event && event.target.tagName === 'A') event.target.classList.add('active');

    if (category === 'all') {
        renderGames(gamesDatabase);
    } else {
        renderGames(gamesDatabase.filter(g => g.category.includes(category)));
    }
}

function searchGames() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    renderGames(gamesDatabase.filter(g => g.title.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q)));
}

function openGameModal(id) {
    const game = gamesDatabase.find(g => g.id === id);
    modalTitle.textContent = game.title;

    if (game.mode === 'browser') {
        modalBody.innerHTML = `
            <iframe src="${game.embedUrl}" class="game-iframe" allowfullscreen></iframe>
            <p style="margin-top:12px; color:#c8b6ad; font-size:0.9rem;">💡 نصيحة: يمكنك اللعب مباشرة باستخدام لوحة المفاتيح أو الماوس.</p>
        `;
    } else {
        modalBody.innerHTML = `
            <img src="${game.image}" style="width:100%; height:210px; object-fit:cover; border-radius:14px; margin-bottom:15px;">
            <p style="color:#f3e8e2; margin-bottom:15px;">${game.desc}</p>
            <div class="specs-grid">
                <div><strong>المعالج (CPU):</strong> ${game.cpu}</div>
                <div><strong>الذاكرة (RAM):</strong> ${game.ram}</div>
                <div><strong>كرت الشاشة (GPU):</strong> ${game.gpu}</div>
                <div><strong>نوع النسخة:</strong> ${game.badge}</div>
            </div>
            <a href="${game.link}" target="_blank" class="download-btn">الانتقال إلى صفحة اللعبة الرسمية للتحميل</a>
        `;
    }
    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
    modalBody.innerHTML = '';
}

function openInfoModal(type, e) {
    if (e) e.preventDefault();
    modalTitle.textContent = type === 'privacy' ? 'سياسة الخصوصية (Privacy Policy)' :
                             type === 'terms' ? 'شروط الاستخدام (Terms of Use)' :
                             'إخلاء المسؤولية وحقوق الملكية (DMCA)';
                             
    if (type === 'privacy') {
        modalBody.innerHTML = '<div class="legal-text"><p>نحن في منصة <strong>RushaGames</strong> نضع خصوصية زوارنا في مقدمة أولوياتنا.</p><p>• <strong>ملفات تعريف الارتباط (Cookies):</strong> يستخدم موقعنا ملفات تعريف الارتباط لتحسين تجربة التصفح وعرض إعلانات ملائمة عبر شركاء الإعلانات المعتمدين.</p><p>• <strong>حماية البيانات:</strong> لا نقوم بجمع أو بيع أو مشاركة أي بيانات شخصية حساسة عن الزوار، ويبقى تواصلك عبر البريد الإلكتروني سرياً تماماً.</p></div>';
    } else if (type === 'terms') {
        modalBody.innerHTML = '<div class="legal-text"><p>باستخدامك لمنصة <strong>RushaGames</strong>، فإنك توافق على استخدام الموقع لأغراض الترفيه الشخصي والمعلومات التقنية.</p><p>جميع العلامات التجارية وأغلفة الألعاب المعروضة هي ملك لمطوريها وناشريها الأصليين.</p></div>';
    } else {
        modalBody.innerHTML = '<div class="legal-text"><p>تعمل منصة <strong>RushaGames</strong> كدليل تعريفي وتوفيري لألعاب المتصفح المجانية وألعاب الحاسوب.</p><p>نحن نحترم حقوق الملكية الفكرية بشكل كامل؛ لذا لا نستضيف أي ملفات ألعاب مقرصنة على خوادمنا، وجميع روابط التحميل توجه المستخدم مباشرة إلى المتاجر الرسمية (مثل Steam و GOG).</p></div>';
    }
    modal.style.display = 'flex';
}

window.onclick = (e) => { if (e.target === modal) closeModal(); };

// تحديث صورة البانر الكبيرة تلقائياً أيضاً
const bannerImg = document.querySelector('.banner-card img');
if (bannerImg) bannerImg.src = steamCdn + "271590/header.jpg";

renderGames(gamesDatabase);
