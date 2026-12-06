    window.addEventListener('load', function () {
        const preloader = document.getElementById('preloader');
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 500);
    });

    emailjs.init('InYbbu2JFu38sZxn3');

    const scrollEl = document.getElementById('scroll-container');

    // Smooth, eased mouse-wheel scrolling (consistent across browsers/OS,
    // since native wheel scroll on an overflow container can feel jumpy,
    // especially in Firefox on Linux).
    let targetScroll = scrollEl.scrollTop;
    let wheelAnimating = false;

    function animateWheelScroll() {
        const current = scrollEl.scrollTop;
        const diff = targetScroll - current;
        if (Math.abs(diff) < 0.5) {
            scrollEl.scrollTop = targetScroll;
            wheelAnimating = false;
            return;
        }
        scrollEl.scrollTop = current + diff * 0.15;
        requestAnimationFrame(animateWheelScroll);
    }

    scrollEl.addEventListener('wheel', function (e) {
        if (e.ctrlKey) return; // don't hijack pinch-zoom
        e.preventDefault();
        const maxScroll = scrollEl.scrollHeight - scrollEl.clientHeight;
        targetScroll = Math.min(maxScroll, Math.max(0, targetScroll + e.deltaY));
        if (!wheelAnimating) {
            wheelAnimating = true;
            requestAnimationFrame(animateWheelScroll);
        }
    }, { passive: false });

    document.getElementById('posalji').addEventListener('click', function () {
        const ime = document.getElementById('ime-input').value;
        const email = document.getElementById('email-input').value;
        const poruka = document.getElementById('poruka-input').value;

        if (!ime || !email || !poruka) {
            const dugme = document.getElementById('posalji');
            dugme.classList.add('shake');
            setTimeout(() => dugme.classList.remove('shake'), 400);
            return;
        }

        emailjs.send('service_3h0mh13', 'template_hlv1rxo', {
            name: ime,
            email: email,
            message: poruka
        }).then(function () {
            const toast = document.getElementById('toast');
            toast.classList.add('vidljiv');
            setTimeout(() => toast.classList.remove('vidljiv'), 3000);
        }).catch(function () {
            alert('Error sending. Please try again.');
        });
    });

    const linkovi = document.querySelectorAll('nav a');

    linkovi.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            zatvoriMeni();
            const cilj = this.getAttribute('href').replace('#', '');
            const el = document.getElementById(cilj);
            targetScroll = el.offsetTop - 20;
            scrollEl.scrollTo({ top: targetScroll, behavior: 'smooth' });
        });
    });

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                linkovi.forEach(l => l.classList.remove('aktivna'));
                const activeLink = document.querySelector(`nav a[href="#${entry.target.id}"]`);
                if (activeLink) activeLink.classList.add('aktivna');
            }
        });
    }, { root: scrollEl, threshold: 0.4 });

    document.querySelectorAll('section').forEach(s => sectionObserver.observe(s));

    const scrollEls = [
        document.querySelector('#projekti h2'),
        document.querySelector('#projekti .podnaslov'),
        document.querySelector('#projekti .counteri'),
        document.querySelector('#projekti .projekti-grid'),
        document.querySelector('#kontakt h2'),
        document.querySelector('#kontakt .kontakt-grid'),
    ].filter(Boolean);

    scrollEls.forEach(el => el.classList.add('scroll-el'));

    const scrollRevealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('vidljiv');
                }, i * 80);
                scrollRevealObserver.unobserve(entry.target);
            }
        });
    }, { root: scrollEl, threshold: 0.15 });

    scrollEls.forEach(el => scrollRevealObserver.observe(el));



    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    window.addEventListener('load', function () {
        document.querySelectorAll('.kartica img').forEach(img => {
            img.classList.add('ucitana');
        });
    });

    const progressBar = document.querySelector('.progress-bar');

    scrollEl.addEventListener('scroll', function () {
        const scrollTop = scrollEl.scrollTop;
        const docHeight = scrollEl.scrollHeight - scrollEl.clientHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = progress + '%';
    });

    const hamburger = document.getElementById('hamburger');
    scrollEl.addEventListener('scroll', function () {
        if (scrollEl.scrollTop > 10) {
            hamburger.classList.add('skriven');
        } else {
            hamburger.classList.remove('skriven');
        }
    }, { passive: true });

    const backToTop = document.getElementById('back-to-top');

    let scrollingToTop = false;

    scrollEl.addEventListener('scroll', function () {
        if (scrollingToTop) {
            if (scrollEl.scrollTop <= 120) scrollingToTop = false;
            return;
        }
        if (scrollEl.scrollTop > 120) {
            backToTop.classList.add('vidljivo');
        } else {
            backToTop.classList.remove('vidljivo');
        }
    });

    backToTop.addEventListener('click', function () {
        scrollingToTop = true;
        backToTop.classList.remove('vidljivo');
        targetScroll = 0;
        scrollEl.scrollTo({ top: 0, behavior: 'smooth' });
    });

    function pokreniCountere() {
        const counteri = document.querySelectorAll('#projekti .counter');
        counteri.forEach(counter => {
            counter.innerText = '0';
            const cilj = parseInt(counter.getAttribute('data-cilj'));
            const korak = cilj / 50;
            const interval = setInterval(() => {
                const trenutno = parseFloat(counter.innerText);
                if (trenutno < cilj) {
                    counter.innerText = Math.ceil(trenutno + korak);
                } else {
                    const plus = counter.getAttribute('data-plus');
                    counter.innerText = cilj + (plus ? '+' : '');
                    clearInterval(interval);
                }
            }, 30);
        });
    }

    let tekst = "Web developer from Serbia";
    const typewriter = document.getElementById('typewriter');
    let i = 0;
    let typewriterInterval = null;

    function startTypewriter() {
        if (!typewriter) return;
        if (typewriterInterval) clearInterval(typewriterInterval);
        typewriter.textContent = '';
        i = 0;
        typewriterInterval = setInterval(() => {
            if (i < tekst.length) {
                typewriter.textContent += tekst[i];
                i++;
            } else {
                clearInterval(typewriterInterval);
            }
        }, 35);
    }

    setTimeout(startTypewriter, 1600);

    const bio = document.querySelector('.o-meni-bio');
    const bioObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            bio.classList.add('vidljiva');
            bioObserver.unobserve(bio);
        }
    }, { threshold: 0.2, root: scrollEl });
    bioObserver.observe(bio);

    function animirajKartice() {
        const kartice = document.querySelectorAll('.kartica');
        const observer = new IntersectionObserver((entries) => {
            const vidljive = entries.filter(entry => entry.isIntersecting);
            vidljive.forEach((entry, i) => {
                setTimeout(() => {
                    entry.target.classList.add('vidljiva');
                }, i * 250);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1, root: scrollEl });
        kartice.forEach(kartica => observer.observe(kartica));
    }

    let countersDone = false;
    const projektiObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !countersDone) {
            countersDone = true;
            pokreniCountere();
            animirajKartice();
        }
    }, { root: scrollEl, threshold: 0.1 });
    projektiObserver.observe(document.getElementById('projekti'));

    function zatvoriMeni() {
        document.querySelector('nav').classList.remove('open');
        document.getElementById('menu-overlay').classList.remove('active');
        hamburger.classList.remove('menu-open');
        hamburger.innerHTML = '&#9776;';
    }

    hamburger.addEventListener('click', function () {
        const nav = document.querySelector('nav');
        if (nav.classList.contains('open')) {
            zatvoriMeni();
        } else {
            nav.classList.add('open');
            hamburger.classList.add('menu-open');
            document.getElementById('menu-overlay').classList.add('active');
            this.innerHTML = '&#10005;';
        }
    });

    document.getElementById('menu-overlay').addEventListener('click', zatvoriMeni);

    document.querySelector('nav').addEventListener('click', function (e) {
        if (e.target === this) zatvoriMeni();
    });

    const translations = {
        en: {
            nav_about: 'About me',
            nav_projects: 'Projects',
            nav_contact: 'Contact',
            hello: 'Hello!',
            ime: "I'm Mihajlo Savović",
            typewriter: 'Web developer from Serbia',
            bio: "Student and frontend developer in Prague.<br>Feel free to ask anything — I will answer with the help of my AI assistant.",
            contact_btn: 'Contact me',
            projects_title: 'My Projects',
            projects_sub: "Here's an example of my work",
            counter_projects: 'Projects',
            counter_years: 'Years of learning',
            counter_hours: 'Hours coding',
            card_title: 'Portfolio website',
            card_desc: 'Personal portfolio site built from scratch. Responsive design, animations, JavaScript interactivity.',
            card2_title: 'Camilius — AI website builder',
            card2_desc: 'AI-powered SaaS platform that generates a complete business website from a short description, with a built-in AI chat agent, appointment booking, custom domains and subscription billing.',
            card3_title: 'Freelance client websites',
            card3_desc: 'Websites delivered for real clients — a law firm and a physiotherapy practice — handling layout, content and deployment end-to-end.',
            view_project: 'View project',
            contact_title: 'Contact',
            contact_info: 'Information',
            lokacija: '📍 Prague, Czech Republic',
            call_me: 'Call me',
            label_name: 'Your name',
            label_email: 'Your email',
            label_msg: 'Your message',
            send_btn: 'Send message',
            footer: '© 2026 Mihajlo Savović. All rights reserved.',
            ai_placeholder: 'What would you like to know?',
            toast: '✅ Message sent!',
            ai_title: 'AI assistant for your website',
            ai_sub: 'A chat that answers your customers 24/7 using your business data. Try three fictional examples:',
            demo1_title: 'Hair salon',
            demo1_desc: 'Answers questions about prices, opening hours and appointments.',
            demo2_title: 'Physiotherapy clinic',
            demo2_desc: 'Lists services and prices, answers in English, Spanish and more, gives no medical advice.',
            demo3_title: 'Law office',
            demo3_desc: 'Explains practice areas and how to book, gives no legal advice.',
            demo_btn: 'Try the demo',
            ai_note: 'The examples are fictional. For your business the assistant is set up with your services and prices. Contact me for an offer.',
        },
        sr: {
            nav_about: 'O meni',
            nav_projects: 'Projekti',
            nav_contact: 'Kontakt',
            hello: 'Zdravo!',
            ime: 'Ja sam Mihajlo Savović',
            typewriter: 'Web developer iz Srbije',

            bio: 'Student i frontend developer u Pragu.<br>Slobodno postavite bilo koje pitanje — odgovoricu Vam uz podršku svog AI asistenta.',
            contact_btn: 'Kontaktiraj me',
            projects_title: 'Moji projekti',
            projects_sub: 'Evo primera mog rada',
            counter_projects: 'Projekata',
            counter_years: 'Godina učenja',
            counter_hours: 'Sati kodiranja',
            card_title: 'Portfolio sajt',
            card_desc: 'Lični portfolio sajt napravljen od nule. Responzivan dizajn, animacije, JavaScript interaktivnost.',
            card2_title: 'Camilius — AI graditelj sajtova',
            card2_desc: 'AI SaaS platforma koja generiše kompletan sajt za biznis na osnovu kratkog opisa, sa ugrađenim AI chat asistentom, zakazivanjem termina, custom domenima i pretplatama.',
            card3_title: 'Sajtovi za klijente (freelance)',
            card3_desc: 'Sajtovi napravljeni za stvarne klijente — advokatsku kancelariju i fizioterapijsku ordinaciju — od dizajna i sadržaja do postavljanja na mrežu.',
            view_project: 'Pogledaj projekat',
            contact_title: 'Kontakt',
            contact_info: 'Informacije',
            lokacija: '📍 Prag, Češka Republika',
            call_me: 'Pozovi me',
            label_name: 'Vaše ime',
            label_email: 'Vaš email',
            label_msg: 'Vaša poruka',
            send_btn: 'Pošalji poruku',
            footer: '© 2026 Mihajlo Savović. Sva prava zadržana.',
            ai_placeholder: 'Šta biste želeli da znate?',
            toast: '✅ Poruka poslata!',
            ai_title: 'AI asistent za vaš sajt',
            ai_sub: 'Chat koji odgovara vašim klijentima 24/7 na osnovu podataka vašeg biznisa. Isprobajte tri izmišljena primera:',
            demo1_title: 'Frizerski salon',
            demo1_desc: 'Odgovara na pitanja o cenama, radnom vremenu i terminima.',
            demo2_title: 'Fizioterapijska ordinacija',
            demo2_desc: 'Navodi usluge i cene, odgovara na engleskom, španskom i drugim jezicima, ne daje medicinske savete.',
            demo3_title: 'Advokatska kancelarija',
            demo3_desc: 'Objašnjava oblasti rada i zakazivanje, ne daje pravne savete.',
            demo_btn: 'Isprobaj demo',
            ai_note: 'Primeri su izmišljeni. Za vaš biznis asistent se podešava prema vašim uslugama i cenama. Pišite mi za ponudu.',
        },
        cs: {
            nav_about: 'O mně',
            nav_projects: 'Projekty',
            nav_contact: 'Kontakt',
            hello: 'Ahoj!',
            ime: 'Jsem Mihajlo Savović',
            typewriter: 'Web developer ze Srbska',
            bio: 'Student a frontend developer v Praze.<br>Neváhejte se na cokoli zeptat — odpovím Vám s pomocí svého AI asistenta.',
            contact_btn: 'Kontaktujte mě',
            projects_title: 'Moje projekty',
            projects_sub: 'Zde je příklad mé práce',
            counter_projects: 'Projektů',
            counter_years: 'Let učení',
            counter_hours: 'Hodin kódování',
            card_title: 'Portfolio web',
            card_desc: 'Osobní portfolio stránka vytvořená od nuly. Responzivní design, animace, interaktivita v JavaScriptu.',
            card2_title: 'Camilius — AI tvorba webů',
            card2_desc: 'AI SaaS platforma, která vygeneruje kompletní web pro firmu na základě krátkého popisu, s vestavěným AI chat asistentem, rezervacemi termínů, vlastními doménami a předplatným.',
            card3_title: 'Weby pro klienty (freelance)',
            card3_desc: 'Weby vytvořené pro reálné klienty — advokátní kancelář a fyzioterapeutickou ordinaci — od návrhu a obsahu až po nasazení.',
            view_project: 'Zobrazit projekt',
            contact_title: 'Kontakt',
            contact_info: 'Informace',
            lokacija: '📍 Praha, Česká republika',
            call_me: 'Zavolat mi',
            label_name: 'Vaše jméno',
            label_email: 'Váš email',
            label_msg: 'Vaše zpráva',
            send_btn: 'Odeslat zprávu',
            footer: '© 2026 Mihajlo Savović. Všechna práva vyhrazena.',
            ai_placeholder: 'Co byste chtěli vědět?',
            toast: '✅ Zpráva odeslána!',
            ai_title: 'AI asistent pro váš web',
            ai_sub: 'Chat, který odpovídá vašim zákazníkům 24/7 na základě údajů vašeho podnikání. Vyzkoušejte tři smyšlené ukázky:',
            demo1_title: 'Kadeřnictví',
            demo1_desc: 'Odpovídá na dotazy o cenách, otevírací době a rezervacích.',
            demo2_title: 'Fyzioterapeutická ordinace',
            demo2_desc: 'Uvádí služby a ceny, odpovídá anglicky, španělsky a dalšími jazyky, nedává lékařské rady.',
            demo3_title: 'Advokátní kancelář',
            demo3_desc: 'Vysvětluje oblasti práce a objednání, nedává právní rady.',
            demo_btn: 'Vyzkoušet ukázku',
            ai_note: 'Ukázky jsou smyšlené. Pro váš byznys se asistent nastaví podle vašich služeb a cen. Napište mi pro nabídku.',
        }
    };

    const langData = {
        en: { flag: 'https://flagcdn.com/w40/gb.png', label: 'EN' },
        sr: { flag: 'https://flagcdn.com/w40/rs.png', label: 'SR' },
        cs: { flag: 'https://flagcdn.com/w40/cz.png', label: 'CS' },
    };

    let currentLang = 'en';

    function updateDropdowns() {
        ['', '-desktop'].forEach(suffix => {
            const flag = document.getElementById('lang-flag' + suffix);
            const options = document.getElementById('lang-options' + suffix);
            if (!flag || !options) return;
            flag.src = langData[currentLang].flag;
            flag.alt = langData[currentLang].label;
            options.innerHTML = '';
            Object.keys(langData).forEach(lang => {
                if (lang === currentLang) return;
                const btn = document.createElement('button');
                btn.className = 'lang-option-btn';
                btn.innerHTML = `<img src="${langData[lang].flag}" alt="${langData[lang].label}" style="width:24px;height:auto;"><span>${langData[lang].label}</span>`;
                btn.addEventListener('click', () => {
                    promeniJezik(lang);
                    closeDropdowns();
                });
                options.appendChild(btn);
            });
        });
    }

    function closeDropdowns() {
        document.getElementById('lang-dropdown').classList.remove('open');
        const dd = document.getElementById('lang-dropdown-desktop');
        if (dd) dd.classList.remove('open');
    }

    function applyLang(lang) {
        const t = translations[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key] !== undefined) el.innerHTML = t[key];
        });
        tekst = t.typewriter;
        startTypewriter();
        updateDropdowns();
        const aiInput = document.getElementById('ai-chat-input');
        if (aiInput) aiInput.placeholder = t.ai_placeholder;
    }

    function promeniJezik(targetLang) {
        const preloader = document.getElementById('preloader');
        preloader.style.display = 'flex';
        preloader.style.opacity = '1';
        setTimeout(() => {
            currentLang = targetLang;
            applyLang(currentLang);
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 500);
        }, 150);
    }

    document.getElementById('lang-toggle').addEventListener('click', () => {
        document.getElementById('lang-dropdown').classList.toggle('open');
        const dd = document.getElementById('lang-dropdown-desktop');
        if (dd) dd.classList.remove('open');
    });

    document.getElementById('lang-toggle-desktop').addEventListener('click', () => {
        document.getElementById('lang-dropdown-desktop').classList.toggle('open');
        document.getElementById('lang-dropdown').classList.remove('open');
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('#lang-dropdown') && !e.target.closest('#lang-dropdown-desktop')) {
            closeDropdowns();
        }
    });

    scrollEl.addEventListener('scroll', function () {
        const dropdown = document.getElementById('lang-dropdown');
        if (scrollEl.scrollTop > 10) dropdown.classList.add('skriven');
        else dropdown.classList.remove('skriven');
    }, { passive: true });

    updateDropdowns();


    document.querySelectorAll('.socijalne a').forEach(ikona => {
        ikona.addEventListener('click', function () {
            this.classList.remove('tapnuto');
            void this.offsetWidth;
            this.classList.add('tapnuto');
            setTimeout(() => this.classList.remove('tapnuto'), 450);
        });
    });

    const focusOverlay = document.getElementById('focus-overlay');

    const aiInline = document.getElementById('ai-inline');

    const aiPlaceholder = document.createElement('div');
    aiInline.parentNode.insertBefore(aiPlaceholder, aiInline);
    aiPlaceholder.style.display = 'none';

    const isMobile = () => window.innerWidth <= 768;

    function activateFocus() {
        if (isMobile()) return;
        const h = aiInline.offsetHeight;
        const mt = parseInt(getComputedStyle(aiInline).marginTop) || 0;
        aiPlaceholder.style.height = (h + mt) + 'px';
        aiPlaceholder.style.display = 'block';
        focusOverlay.classList.add('active');
        aiInline.classList.add('centered');
        backToTop.classList.remove('vidljivo');
    }

    function deactivateFocus() {
        if (isMobile()) return;
        aiInline.style.transition = 'opacity 0.2s ease';
        aiInline.style.opacity = '0';
        focusOverlay.style.transition = 'opacity 0.2s ease';
        focusOverlay.classList.remove('active');
        setTimeout(() => {
            aiInline.classList.remove('centered');
            aiPlaceholder.style.display = 'none';
            aiInline.style.opacity = '';
            aiInline.style.transition = '';
            focusOverlay.style.transition = '';
        }, 200);
        document.activeElement.blur();
    }

    document.getElementById('ai-chat-input').addEventListener('focus', activateFocus);
    document.getElementById('ai-chat-input').addEventListener('blur', (e) => {
        if (e.relatedTarget === document.getElementById('ai-chat-send')) return;
        if (!focusOverlay.matches(':hover')) deactivateFocus();
    });

    focusOverlay.addEventListener('click', deactivateFocus);

    const aiInput = document.getElementById('ai-chat-input');
    const aiSend = document.getElementById('ai-chat-send');
    const aiMessages = document.getElementById('ai-inline-messages');
    const chatHistory = [];

    function addUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'ai-msg user';
        msg.textContent = text;
        aiMessages.appendChild(msg);
        aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    function addBotMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'ai-msg bot';
        msg.textContent = text;
        aiMessages.appendChild(msg);
        aiMessages.scrollTop = aiMessages.scrollHeight;
    }

    async function sendMessage() {
        const text = aiInput.value.trim();
        if (!text) return;
        aiInput.value = '';
        addUserMessage(text);
        chatHistory.push({ role: 'user', content: text });

        const typing = document.createElement('div');
        typing.className = 'ai-typing';
        typing.textContent = 'Typing...';
        aiMessages.appendChild(typing);
        aiMessages.scrollTop = aiMessages.scrollHeight;

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text, lang: currentLang, history: chatHistory.slice(0, -1) }),
            });
            const data = await res.json();
            typing.remove();
            chatHistory.push({ role: 'assistant', content: data.reply });
            addBotMessage(data.reply);
        } catch {
            typing.remove();
            addBotMessage('Something went wrong. Please try again.');
        }
    }

    aiSend.addEventListener('mousedown', (e) => e.preventDefault());
    aiSend.addEventListener('click', sendMessage);
    aiInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') sendMessage(); });
