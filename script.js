        /* CURSOR */
        const cur = document.getElementById('cursor'), ring = document.getElementById('cursor-ring');
        let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
        document.addEventListener('mousemove', e => { 
            mouseX = e.clientX; mouseY = e.clientY; 
            cur.style.left = mouseX + 'px'; cur.style.top = mouseY + 'px'; 
            if (ringX === 0 && ringY === 0) { ringX = mouseX; ringY = mouseY; }
        });
        function animateRing() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            ring.style.left = ringX + 'px'; ring.style.top = ringY + 'px';
            requestAnimationFrame(animateRing);
        }
        requestAnimationFrame(animateRing);

        document.querySelectorAll('a,button,.gcell,.tl-item,.stile,.lcard,.hcard').forEach(el => {
            el.addEventListener('mouseenter', () => { cur.style.width = '24px'; cur.style.height = '24px'; ring.style.width = '48px'; ring.style.height = '48px'; ring.style.borderColor = 'rgba(200, 146, 58, 0.8)'; });
            el.addEventListener('mouseleave', () => { cur.style.width = '14px'; cur.style.height = '14px'; ring.style.width = '38px'; ring.style.height = '38px'; ring.style.borderColor = 'rgba(200, 146, 58, 0.4)'; });
        });

        /* PROGRESS */
        window.addEventListener('scroll', () => { const h = document.body.scrollHeight - window.innerHeight; document.getElementById('progress').style.width = (window.scrollY / h * 100) + '%' }, { passive: true });

        /* SLIDESHOW */
        const slides = document.querySelectorAll('.slide'), dots2 = document.querySelectorAll('.dot');
        let si = 0, st;
        function goSlide(n) { slides[si].classList.remove('on'); dots2[si].classList.remove('on'); si = n; slides[si].classList.add('on'); dots2[si].classList.add('on'); clearInterval(st); st = setInterval(() => goSlide((si + 1) % slides.length), 5800) }
        st = setInterval(() => goSlide((si + 1) % slides.length), 5800);

        /* LANGUAGE */
        function toggleLang() { const b = document.body, btn = document.getElementById('lang-btn'); b.classList.toggle('jp'); btn.textContent = b.classList.contains('jp') ? '🌸 English' : '🌸 日本語' }

        /* REVEAL */
        const ros = document.querySelectorAll('.reveal');
        new IntersectionObserver((ents) => ents.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); } }), { threshold: .1 }).observe && document.querySelectorAll('.reveal').forEach(el => { new IntersectionObserver(ents => { ents.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in') } }) }, { threshold: .1 }).observe(el) });

        /* COUNTER */
        function animN(el, target) { let v = 0, speed = Math.max(1, Math.floor(target / 70)); const iv = setInterval(() => { v += speed; if (v >= target) { el.textContent = target.toLocaleString(); clearInterval(iv) } else el.textContent = v.toLocaleString() }, 18) }
        document.querySelectorAll('.stat-grid').forEach(g => { new IntersectionObserver(ents => { ents.forEach(e => { if (e.isIntersecting) { g.querySelectorAll('[data-n]').forEach(el => animN(el, +el.dataset.n)); e.target.setAttribute('data-counted', '1') } }) }, { threshold: .2 }).observe(g) });

        /* H-SCROLL DRAG */
        const hw = document.getElementById('hWrap');
        let dn = false, sX, sl2;
        hw.addEventListener('mousedown', e => { dn = true; sX = e.pageX - hw.offsetLeft; sl2 = hw.scrollLeft; hw.style.userSelect = 'none' });
        ['mouseleave', 'mouseup'].forEach(ev => hw.addEventListener(ev, () => { dn = false; hw.style.userSelect = '' }));
        hw.addEventListener('mousemove', e => { if (!dn) return; e.preventDefault(); hw.scrollLeft = sl2 - (e.pageX - hw.offsetLeft - sX) * 1.25 });

        /* TIMELINE */
        function togTl(item) { const was = item.classList.contains('open'); document.querySelectorAll('.tl-item.open').forEach(i => i.classList.remove('open')); if (!was) item.classList.add('open') }

        /* LIGHTBOX */
        function openLb(cell) { const img = cell.querySelector('img'); if (!img || img.style.display === 'none') return; document.getElementById('lb-img').src = img.src; document.getElementById('lb-cap').textContent = img.dataset.cap || ''; document.getElementById('lb').classList.add('open'); document.body.classList.add('no-scroll') }
        function closeLb() { document.getElementById('lb').classList.remove('open'); document.body.classList.remove('no-scroll') }
        document.getElementById('lb').addEventListener('click', e => { if (e.target === document.getElementById('lb')) closeLb() });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb() });

        /* CULTURE TABS */
        function showTab(id, btn) { document.querySelectorAll('.ctab').forEach(t => t.classList.remove('on')); document.querySelectorAll('.cpanel').forEach(p => p.classList.remove('on')); btn.classList.add('on'); document.getElementById('ct-' + id).classList.add('on') }

        /* ACTIVE NAV */
        const sids = ['overview', 'story', 'timeline', 'gallery', 'culture', 'legacy'];
        window.addEventListener('scroll', () => { let c = ''; sids.forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 140) c = id }); document.querySelectorAll('nav a').forEach(a => { a.classList.remove('act'); if (a.getAttribute('href') === '#' + c) a.classList.add('act') }) }, { passive: true });

        /* RIPPLE EFFECT */
        document.addEventListener('click', e => {
            if (e.target.closest('#waka-btn') || e.target.closest('#waka-modal')) return;
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.left = e.clientX + 'px';
            ripple.style.top = e.clientY + 'px';
            document.body.appendChild(ripple);
            setTimeout(() => ripple.remove(), 1200);
        });

        /* WAKA ORACLE */
        const wakaPoems = [
            {
                jp: "ひさかたの 光のどけき 春の日に<br>しづ心なく 花の散るらむ",
                en: "In the peaceful light of the ever-shining sun in spring,<br>why do the cherry blossoms fall in such a flurry?",
                author: "Ki no Tomonori"
            },
            {
                jp: "君がため 春の野に出でて 若菜摘む<br>わが衣手に 雪は降りつつ",
                en: "For your sake, I went out into the spring fields to pick young greens,<br>while the snow fell softly on my sleeves.",
                author: "Emperor Kōkō"
            },
            {
                jp: "秋来ぬと 目にはさやかに 見えねども<br>風の音にぞ おどろかれぬる",
                en: "Though autumn's arrival is not yet clearly visible to the eye,<br>I am startled by the sound of the wind.",
                author: "Fujiwara no Toshiyuki"
            },
            {
                jp: "色見えで うつろふものは 世の中の<br>人の心の 花にぞありける",
                en: "That which fades without its colour showing<br>is the flower of the human heart in this world.",
                author: "Ono no Komachi"
            }
        ];

        function openOracle() {
            const modal = document.getElementById('waka-modal');
            const poem = wakaPoems[Math.floor(Math.random() * wakaPoems.length)];
            document.getElementById('w-jp').innerHTML = `<div class="w-poem-jp-container">${poem.jp}</div>`;
            document.getElementById('w-en').innerHTML = poem.en;
            document.getElementById('w-author').innerText = "— " + poem.author;
            modal.classList.add('open');
        }

        function closeOracle() {
            document.getElementById('waka-modal').classList.remove('open');
        }

        document.getElementById('waka-modal').addEventListener('click', e => {
            if (e.target.id === 'waka-modal') closeOracle();
        });
