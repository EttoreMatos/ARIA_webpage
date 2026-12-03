/* Se o Asaas redirecionar o success/cancel para o site dentro de uma janela externa,
   avisa a janela principal e fecha a ponte. */
   (function bridgeBillingFromExternalWindow() {
    try {
        if (window.self === window.top) return;
        const params = new URLSearchParams(window.location.search);
        const billing = params.get('billing');
        if (!billing) return;
        window.parent.postMessage({ source: 'aria-billing', billing }, window.location.origin);
        document.documentElement.innerHTML = '<body style="margin:0;background:#0d0612;color:#f4eef5;font-family:system-ui;display:flex;align-items:center;justify-content:center;min-height:100vh">Concluído…</body>';
    } catch (_) { /* ignore */ }
})();

const siteT = (value) => window.ariaI18n && window.ariaI18n.t
    ? window.ariaI18n.t(value)
    : value;

const cursor = document.getElementById('cursor');
const prefersCoarse = window.matchMedia('(hover: none), (pointer: coarse)').matches;
let mx = 0, my = 0;
let cx = 0, cy = 0;

if (cursor && !prefersCoarse) {
    document.documentElement.classList.add('has-paw-cursor');
    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
    });

    function animCursor() {
        cx += (mx - cx) * 0.2;
        cy += (my - cy) * 0.2;
        cursor.style.left = cx + 'px';
        cursor.style.top = cy + 'px';
        requestAnimationFrame(animCursor);
    }
    animCursor();

    const pawEllipses = document.querySelectorAll('#pawSvg ellipse');
    document.querySelectorAll('a, button, .feature-card, .command-item, .cmd-tab, .plan-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            pawEllipses.forEach(e => e.setAttribute('fill', '#FFB347'));
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            pawEllipses.forEach(e => e.setAttribute('fill', '#FF9A6C'));
        });
    });

    document.querySelectorAll('input').forEach(el => {
        el.addEventListener('mouseenter', () => { cursor.style.opacity = '0'; });
        el.addEventListener('mouseleave', () => { cursor.style.opacity = '1'; });
    });
} else if (cursor) {
    cursor.style.display = 'none';
}

/* ══════════════════════════════════════
   PARALLAX SUAVE NA IMAGEM DA ARIA
══════════════════════════════════════ */
const ariaImg = document.getElementById('heroImage');
if (ariaImg && !prefersCoarse) {
    document.addEventListener('mousemove', e => {
        const x = window.innerWidth / 2;
        const y = window.innerHeight / 2;
        const dx = (e.clientX - x) / 40;
        const dy = (e.clientY - y) / 40;
        ariaImg.style.transform = `translate(${dx}px, ${dy}px) rotateY(${dx / 2}deg) rotateX(${-dy / 2}deg)`;
    });
}

/* ══════════════════════════════════════
   GLITCH NA IMAGEM DA ARIA
══════════════════════════════════════ */
(function setupAriaGlitch() {
    const glitch = document.getElementById('ariaGlitch');
    const img = document.getElementById('ariaImg');
    if (!glitch || !img) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const layers = glitch.querySelectorAll('.aria-glitch-layer, .aria-glitch-rgb');
    const rand = (min, max) => min + Math.random() * (max - min);
    const CLASSIC = 'is-glitch-classic';
    const RGB = 'is-glitch-rgb';
    let active = null;

    function syncLayers() {
        const src = img.currentSrc || img.src;
        if (!src) return;
        layers.forEach((layer) => {
            if (layer.src !== src) layer.src = src;
        });
    }
    if (img.complete) syncLayers();
    img.addEventListener('load', syncLayers);

    function play(type) {
        if (active) return false;
        active = type;
        glitch.classList.remove(CLASSIC, RGB);
        void glitch.offsetWidth;
        glitch.classList.add(type);
        window.setTimeout(() => {
            glitch.classList.remove(type);
            active = null;
        }, 1000);
        return true;
    }

    function triggerClassic() {
        if (!play(CLASSIC)) {
            window.setTimeout(triggerClassic, 400);
            return;
        }
        scheduleClassic();
    }

    function triggerRgb() {
        if (!play(RGB)) {
            window.setTimeout(triggerRgb, 400);
            return;
        }
        scheduleRgb();
    }

    function scheduleClassic() {
        window.setTimeout(triggerClassic, rand(5500, 11000));
    }
    function scheduleRgb() {
        window.setTimeout(triggerRgb, rand(16000, 28000));
    }

    window.setTimeout(triggerClassic, rand(2800, 6000));
    window.setTimeout(triggerRgb, rand(12000, 18000));
})();

/* ══════════════════════════════════════
   POEIRA MÁGICA INTERATIVA (PARTÍCULAS)
══════════════════════════════════════ */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let viewW = window.innerWidth;
let viewH = window.innerHeight;

function resizeCanvas() {
    if (!canvas || !ctx) return;
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    canvas.style.width = viewW + 'px';
    canvas.style.height = viewH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const EMBER_COLORS = [
    'rgba(180, 86, 42, 0.28)',
    'rgba(118, 62, 140, 0.22)',
    'rgba(196, 112, 78, 0.22)',
    'rgba(180, 140, 72, 0.14)'
];
const STAR_COLORS = [
    'rgba(255, 255, 255, 0.28)',
    'rgba(186, 178, 210, 0.2)',
    'rgba(220, 196, 168, 0.16)'
];

const particlesCount = (canvas && ctx)
    ? (window.matchMedia('(max-width: 768px)').matches ? 28 : 72)
    : 0;
const particles = (canvas && ctx)
    ? Array.from({ length: particlesCount }, () => createParticle(true))
    : [];

function createParticle(randomY = false) {
    const w = viewW;
    const h = viewH;
    const isStar = Math.random() < 0.38;
    return {
        kind: isStar ? 'star' : 'ember',
        x: Math.random() * w,
        y: randomY ? Math.random() * h : h + 15,
        r: isStar ? Math.random() * 1.15 + 0.25 : Math.random() * 2.3 + 0.55,
        speedY: isStar ? Math.random() * 0.08 + 0.02 : Math.random() * 0.42 + 0.14,
        speedX: (Math.random() - 0.5) * (isStar ? 0.05 : 0.12),
        color: isStar
            ? STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)]
            : EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: Math.random() * 0.02 + 0.004,
        baseAlpha: isStar ? Math.random() * 0.35 + 0.18 : Math.random() * 0.4 + 0.2
    };
}

function drawParticles() {
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, viewW, viewH);
    
    particles.forEach(p => {
        p.phase += p.phaseSpeed;
        
        // Oscilação de tamanho e opacidade (Efeito cintilante de pirilampos)
        const pulse = Math.sin(p.phase);
        const currentAlpha = Math.max(0.05, p.baseAlpha + pulse * 0.15);
        const currentRadius = Math.max(0.4, p.r + pulse * 0.3);
        
        // Movimento ascendente e agitação horizontal natural
        p.y -= p.speedY;
        p.x += p.speedX + Math.sin(p.phase) * 0.08;
        
        // Repulsão suave do rato (interação física mágica com a patinha)
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 130;
        
        if (dist < maxDist) {
            const force = (maxDist - dist) / maxDist;
            const angle = Math.atan2(dy, dx);
            // Afasta as partículas levemente em rota oposta ao cursor
            p.x += Math.cos(angle) * force * 1.8;
            p.y += Math.sin(angle) * force * 1.8;
        }
        
        // Desenhar partícula
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        
        const baseColor = p.color.substring(0, p.color.lastIndexOf(','));
        ctx.fillStyle = `${baseColor}, ${currentAlpha})`;
        ctx.fill();
        
        // Reposicionar no fundo se passar o topo ou sair demasiado do ecrã
        if (p.y < -15 || p.x < -15 || p.x > viewW + 15) {
            Object.assign(p, createParticle(false));
        }
    });
    
    particlesRaf = requestAnimationFrame(drawParticles);
}

let particlesRaf = 0;
function startParticles() {
    if (!canvas || !ctx || reduceMotion || particlesRaf) return;
    particlesRaf = requestAnimationFrame(drawParticles);
}
function stopParticles() {
    if (particlesRaf) cancelAnimationFrame(particlesRaf);
    particlesRaf = 0;
}
document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopParticles();
    else startParticles();
});
startParticles();

/* ══════════════════════════════════════
   NAVBAR SCROLL (GLASSMORPHISM) + FAB
══════════════════════════════════════ */
function updateScrollChrome() {
    const nav = document.getElementById('navbar');
    const fab = document.getElementById('discordFab');
    const leftHome = window.scrollY > 80;
    if (nav) nav.classList.toggle('scrolled', leftHome);
    if (fab) fab.classList.toggle('is-visible', leftHome);
}
window.addEventListener('scroll', updateScrollChrome, { passive: true });
updateScrollChrome();

/* ══════════════════════════════════════
   MENU MOBILE
══════════════════════════════════════ */
const navToggle = document.getElementById('navToggle');
const navBackdrop = document.getElementById('navBackdrop');
const primaryNav = document.getElementById('primaryNav');

function setMobileNav(open) {
    document.body.classList.toggle('nav-open', open);
    if (navToggle) {
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        navToggle.setAttribute('aria-label', siteT(open ? 'Fechar menu' : 'Abrir menu'));
    }
    if (navBackdrop) {
        navBackdrop.hidden = !open;
        navBackdrop.classList.toggle('is-open', open);
    }
}
window.addEventListener('aria:localechange', () => {
    if (navToggle) {
        navToggle.setAttribute(
            'aria-label',
            siteT(document.body.classList.contains('nav-open') ? 'Fechar menu' : 'Abrir menu')
        );
    }
});

if (navToggle) {
    navToggle.addEventListener('click', () => {
        setMobileNav(!document.body.classList.contains('nav-open'));
    });
}
if (navBackdrop) {
    navBackdrop.addEventListener('click', () => setMobileNav(false));
}
if (primaryNav) {
    primaryNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMobileNav(false));
    });
}
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMobileNav(false);
});
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) setMobileNav(false);
});

document.querySelectorAll('.discord-fab, .footer-discord').forEach((el) => {
    if (!cursor || prefersCoarse) return;
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

/* ══════════════════════════════════════
   SMOOTH SCROLL PARA LINKS INTERNOS
══════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const targetId = a.getAttribute('href');
        if (targetId === '#') return;
        const t = document.querySelector(targetId);
        if (t) {
            const yOffset = -80; 
            const y = t.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({top: y, behavior: 'smooth'});
        }
    });
});

/* ══════════════════════════════════════
   HINT DE SCROLL (FIXO NA VIEWPORT / SOME AO SAIR DA HOME)
══════════════════════════════════════ */
const heroScrollHint = document.getElementById('heroScrollHint');
const heroSection = document.getElementById('home');
const statsSection = document.getElementById('stats');
if (heroScrollHint && heroSection && statsSection) {
    let heroVisible = true;
    let statsVisible = false;

    const updateHint = () => {
        // Só aparece na home; some ao ver stats e não volta ao descer mais
        heroScrollHint.classList.toggle('is-away', !heroVisible || statsVisible);
    };

    new IntersectionObserver(([entry]) => {
        heroVisible = entry.isIntersecting;
        updateHint();
    }, { threshold: 0.2 }).observe(heroSection);

    new IntersectionObserver(([entry]) => {
        statsVisible = entry.isIntersecting;
        updateHint();
    }, { threshold: 0.05, rootMargin: '0px 0px -8% 0px' }).observe(statsSection);
}

/* ══════════════════════════════════════
   SCROLL REVEAL (ANIMAÇÃO AO DESCER A TELA)
══════════════════════════════════════ */
const revealObserver = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ══════════════════════════════════════
   SISTEMA DE ABAS (TABS) DOS COMANDOS
══════════════════════════════════════ */
document.querySelectorAll('.cmd-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.cmd-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.cmd-panel').forEach(p => p.classList.remove('active'));
        
        tab.classList.add('active');
        const panel = document.getElementById(tab.dataset.target);
        panel.classList.add('active');
        
        panel.querySelectorAll('.reveal').forEach((el, i) => {
            el.classList.remove('visible');
            setTimeout(() => el.classList.add('visible'), i * 60);
        });
    });
});

setTimeout(() => {
    document.querySelectorAll('#tab-geral .reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), i * 80);
    });
}, 500);

/* ══════════════════════════════════════
   ESTATÍSTICAS DINÂMICAS
   Os valores são preenchidos pela ARIA API mais abaixo.
══════════════════════════════════════ */
const statNumberEls = {
    servers: document.getElementById('statServers'),
    commands: document.getElementById('statCommands'),
};

function animateStatValue(element, value) {
    if (!element || !Number.isFinite(value)) return;

    const from = Number.isFinite(Number(element.dataset.value))
        ? Number(element.dataset.value)
        : 0;
    const duration = 700;
    const startTime = performance.now();
    const formatter = new Intl.NumberFormat(window.ariaI18n?.locale || 'pt-BR');

    element.dataset.value = String(value);
    element.dataset.target = String(value);

    function updateCounter(currentTime) {
        const progress = Math.min(1, (currentTime - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = formatter.format(Math.round(from + ((value - from) * eased)));
        if (progress < 1) requestAnimationFrame(updateCounter);
    }

    requestAnimationFrame(updateCounter);
}

document.querySelectorAll('.stat-number').forEach((element) => {
    element.dataset.value = '';
});

/* ══════════════════════════════════════
   ARIA API (auth / checkout / billing)
══════════════════════════════════════ */
// Padrão: mesma origem. O servidor do site2 (scripts/site2_server.py) encaminha /api/* para a ARIA API.
// Para hospedar o site2 em outro lugar, defina window.ARIA_API_BASE_URL antes deste script.
// Local (localhost/file) usa o proxy do site2_server; no site publicado usa a API em produção.
window.ARIA_API_BASE_URL = typeof window.ARIA_API_BASE_URL === 'string' ? window.ARIA_API_BASE_URL : ((/^(localhost|127\.0\.0\.1)?$/.test(location.hostname)) ? '' : 'https://aria-api-xq1h.onrender.com');
const ARIA_SESSION_KEY = 'aria_session_token';
const ARIA_PENDING_KEY = 'aria_pending_action';
const ARIA_AUTH_BUILD = '20260913-oauth-api-callback-v1';
const ARIA_PENDING_GUILD_KEY = 'aria_pending_guild_id';
const ARIA_BOT_CLIENT_ID = '1439670009147293906';
const ARIA_BOT_PERMISSIONS = '5419304106847984';
const ARIA_AUTH_MSG = 'aria-auth';
const authStore = (() => {
    try { return window.localStorage; } catch (_) { /* ignore */ }
    try { return window.sessionStorage; } catch (_) { /* ignore */ }
    const mem = Object.create(null);
    return {
        getItem: (key) => (key in mem ? mem[key] : null),
        setItem: (key, value) => { mem[key] = String(value); },
        removeItem: (key) => { delete mem[key]; },
    };
})();
try {
    const legacy = sessionStorage.getItem(ARIA_SESSION_KEY);
    if (legacy && !authStore.getItem(ARIA_SESSION_KEY)) {
        authStore.setItem(ARIA_SESSION_KEY, legacy);
    }
    sessionStorage.removeItem(ARIA_SESSION_KEY);
} catch (_) { /* ignore */ }
const DEFAULT_AVATAR = 'data:image/svg+xml,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="32" fill="#5865F2"/><circle cx="32" cy="24" r="12" fill="#fff"/><path d="M12 54c4-12 14-18 20-18s16 6 20 18" fill="#fff"/></svg>'
);

const ariaApi = {
    base: () => String(window.ARIA_API_BASE_URL || '').replace(/\/$/, ''),
    getToken() {
        try { return authStore.getItem(ARIA_SESSION_KEY) || ''; }
        catch (_) { return ''; }
    },
    setToken(token) {
        try {
            if (token) authStore.setItem(ARIA_SESSION_KEY, token);
            else authStore.removeItem(ARIA_SESSION_KEY);
        } catch (_) { /* ignore */ }
    },
    getPendingAction() {
        try { return authStore.getItem(ARIA_PENDING_KEY) || ''; }
        catch (_) { return ''; }
    },
    setPendingAction(action) {
        try {
            if (action) authStore.setItem(ARIA_PENDING_KEY, action);
            else authStore.removeItem(ARIA_PENDING_KEY);
        } catch (_) { /* ignore */ }
    },
    getPendingGuildId() {
        try { return authStore.getItem(ARIA_PENDING_GUILD_KEY) || ''; }
        catch (_) { return ''; }
    },
    setPendingGuildId(guildId) {
        try {
            if (guildId) authStore.setItem(ARIA_PENDING_GUILD_KEY, String(guildId));
            else authStore.removeItem(ARIA_PENDING_GUILD_KEY);
        } catch (_) { /* ignore */ }
    },
    async request(path, options = {}) {
        const headers = {
            'Content-Type': 'application/json',
            ...(options.headers || {}),
        };
        const token = this.getToken();
        if (token) headers.Authorization = `Bearer ${token}`;
        const response = await fetch(`${this.base()}${path}`, {
            credentials: 'include',
            ...options,
            headers,
        });
        let data = null;
        try { data = await response.json(); } catch (_) { data = null; }
        if (!response.ok) {
            const detail = (data && (data.detail || data.error)) || `HTTP ${response.status}`;
            throw new Error(typeof detail === 'string' ? detail : JSON.stringify(detail));
        }
        return data;
    },
    loginUrl() {
        return `${this.base()}/api/auth/discord/login`;
    },
    async logout() {
        try { await this.request('/api/auth/logout', { method: 'POST' }); }
        finally {
            this.setToken('');
            this.setPendingAction('');
            this.setPendingGuildId('');
        }
    },
    me() { return this.request('/api/auth/me'); },
    guilds() { return this.request('/api/guilds'); },
    stats() {
        return this.request('/api/stats', {
            cache: 'no-store',
            headers: { Accept: 'application/json' },
        });
    },
    checkoutUser() {
        return this.request('/api/checkout/user', {
            method: 'POST',
            body: JSON.stringify({ plan: 'USER_PREMIUM' }),
        });
    },
    checkoutGuild(guildId) {
        return this.request('/api/checkout/guild', {
            method: 'POST',
            body: JSON.stringify({ plan: 'SERVER_PREMIUM', guild_id: String(guildId) }),
        });
    },
    cancelSubscription() {
        return this.request('/api/billing/cancel', { method: 'POST' });
    },
    // Compat: antigo portal Stripe
    portal() {
        return this.cancelSubscription();
    },
};

const ARIA_STATS_REFRESH_MS = 30_000;
let ariaStatsRefreshTimer = null;

function firstStatsValue(source, keys) {
    for (const key of keys) {
        if (source && source[key] !== undefined && source[key] !== null) {
            return source[key];
        }
    }
    return null;
}

function normalizeAriaStats(payload) {
    const source = payload && payload.stats && typeof payload.stats === 'object'
        ? payload.stats
        : (payload || {});
    const rawOnline = firstStatsValue(source, ['online', 'is_online', 'bot_online']);
    let online = null;
    if (typeof rawOnline === 'boolean') {
        online = rawOnline;
    } else if (typeof rawOnline === 'string') {
        if (/^(online|up|ready|ok|true|1)$/i.test(rawOnline.trim())) online = true;
        if (/^(offline|down|false|0)$/i.test(rawOnline.trim())) online = false;
    }
    if (online === null) {
        const status = String(firstStatsValue(source, ['status', 'bot_status']) || '').toLowerCase();
        if (['online', 'ready', 'up'].includes(status)) online = true;
        if (['offline', 'down'].includes(status)) online = false;
    }

    const toNumber = (value) => {
        const number = Number(value);
        return Number.isFinite(number) && number >= 0 ? Math.floor(number) : null;
    };

    return {
        servers: toNumber(firstStatsValue(source, ['servers', 'server_count', 'guilds', 'guild_count'])),
        commands: toNumber(firstStatsValue(source, ['commands', 'command_count'])),
        online,
        updatedAt: firstStatsValue(source, ['updated_at', 'last_updated', 'timestamp']),
    };
}

function setStatsUnavailable() {
    Object.values(statNumberEls).forEach((element) => {
        if (element) {
            element.textContent = '—';
            element.dataset.value = '';
            element.dataset.target = '';
        }
    });
    const statusValue = document.getElementById('ariaStatusValue');
    const statusText = statusValue?.querySelector('span:last-child');
    if (statusValue) statusValue.classList.remove('is-online', 'is-offline');
    if (statusText) statusText.textContent = siteT('Indisponível');
    const updated = document.getElementById('statsUpdated');
    if (updated) updated.textContent = siteT('Não foi possível atualizar os dados agora.');
}

function renderAriaStats(payload) {
    const stats = normalizeAriaStats(payload);
    if (stats.servers === null || stats.commands === null || stats.online === null) {
        setStatsUnavailable();
        return;
    }

    animateStatValue(statNumberEls.servers, stats.servers);
    animateStatValue(statNumberEls.commands, stats.commands);

    const statusValue = document.getElementById('ariaStatusValue');
    const statusText = statusValue?.querySelector('span:last-child');
    if (statusValue) {
        statusValue.classList.toggle('is-online', stats.online === true);
        statusValue.classList.toggle('is-offline', stats.online === false);
    }
    if (statusText) statusText.textContent = stats.online ? siteT('Online') : siteT('Offline');

    const updated = document.getElementById('statsUpdated');
    if (updated) {
        const timestamp = stats.updatedAt ? new Date(stats.updatedAt) : new Date();
        const time = Number.isNaN(timestamp.getTime())
            ? new Date().toLocaleTimeString(window.ariaI18n?.locale || 'pt-BR', { hour: '2-digit', minute: '2-digit' })
            : timestamp.toLocaleTimeString(window.ariaI18n?.locale || 'pt-BR', { hour: '2-digit', minute: '2-digit' });
        updated.textContent = `${siteT('Atualizado às')} ${time}`;
    }
}

async function refreshAriaStats() {
    try {
        const payload = await ariaApi.stats();
        renderAriaStats(payload);
    } catch (_) {
        setStatsUnavailable();
    }
}

function initDynamicStats() {
    refreshAriaStats();
    if (ariaStatsRefreshTimer) clearInterval(ariaStatsRefreshTimer);
    ariaStatsRefreshTimer = window.setInterval(() => {
        if (!document.hidden) refreshAriaStats();
    }, ARIA_STATS_REFRESH_MS);
}

let authPopupRef = null;
let authPopupPoll = null;
let billingBusy = false;
let lastAuthSnapshot = { authenticated: false, isPremium: false };
let cachedGuilds = [];
let pendingInviteGuild = null;
/** @type {'checkout' | 'invite'} */
let guildFlowPurpose = 'checkout';
let checkoutPollTimer = null;
let checkoutActiveUrl = '';
let checkoutExternalWin = null;
let checkoutExpectPremium = true;
let checkoutCelebrated = false;


function friendlyBillingError(err, fallback) {
    const raw = String(err && err.message ? err.message : err || '').trim();
    const text = raw.replace(/^(Stripe|Asaas):\s*/i, '');

    if (/401|unauthor|não autentic|not authenticated/i.test(text)) {
        return siteT('Sua sessão expirou. Entre com Discord e tente de novo.');
    }
    if (/403|sem permissão|não está presente|não encontrado ou sem permissão/i.test(text)) {
        return siteT('Não foi possível seguir com esse servidor. Confira se você é admin e se a ARIA já está nele.');
    }
    if (/409|já ativa|já possui assinatura|already/i.test(text)) {
        return siteT('Essa assinatura já está ativa. Use “Cancelar assinatura” se quiser encerrar a renovação.');
    }
    if (/payment method types|compatible with your chosen currency|activated payment methods/i.test(text)) {
        return siteT('O pagamento está temporariamente indisponível. Estamos liberando os métodos de cobrança — tente de novo em instantes.');
    }
    if (/no such price|price.*(invalid|not found)|valor asaas não configurado|ASAAS.*não configurad/i.test(text)) {
        return siteT('Este plano ainda não está disponível para compra. Tente mais tarde ou fale com o suporte no servidor oficial.');
    }
    if (/campo customer.*(inválid|invalid)|customer.*(inválid|invalid|not found)/i.test(text)) {
        return siteT('Houve um problema ao vincular seu cadastro de pagamento. Atualize a página e tente novamente — se persistir, fale com o suporte.');
    }
    if (/api key|invalid.?key|authentication.?error|not configured|misconfigured|secret|access_token/i.test(text)) {
        return siteT('O checkout está temporariamente fora do ar. Já estamos ajustando — tente novamente em breve.');
    }
    if (/card.?declined|insufficient.?funds|incorrect.?cvc|expired.?card/i.test(text)) {
        return siteT('Não conseguimos concluir o pagamento com esse cartão. Confira os dados ou use outro método.');
    }
    if (/rate.?limit|too many requests|429/i.test(text)) {
        return siteT('Muitas tentativas seguidas. Espere alguns segundos e tente de novo.');
    }
    if (/502|503|504|bad gateway|service unavailable|gateway timeout/i.test(text)) {
        return siteT('Não deu para abrir o pagamento agora. Tente novamente em alguns instantes.');
    }
    if (/network|failed to fetch|load failed|networkerror/i.test(text)) {
        return siteT('Não foi possível conectar. Verifique sua internet e tente de novo.');
    }
    if (/nenhuma assinatura|não encontramos|404/i.test(text) && /assinatura|cancel/i.test(text)) {
        return siteT('Não encontramos uma assinatura ativa para cancelar.');
    }
    // Evita jogar jargão técnico (Asaas/API/IDs) na cara do usuário.
    if (/stripe|asaas|checkout session|payment_method|whsec|sk_live|sk_test|pk_live|price_|aact_/i.test(text)) {
        return siteT(fallback || 'Não foi possível concluir o pagamento agora. Tente novamente em instantes.');
    }
    if (/^HTTP\s*\d+/i.test(text) || /^\{/.test(text)) {
        return siteT(fallback || 'Algo deu errado ao processar o pagamento. Tente novamente.');
    }
    // Mensagens da API que já estão em português e são legíveis.
    if (text && text.length <= 180 && !/[A-Za-z]+Error|Traceback|Exception/i.test(text)) {
        return siteT(text);
    }
    return siteT(fallback || 'Não foi possível concluir. Tente novamente em instantes.');
}

function inferStatusTone(message) {
    const msg = String(message || '');
    // Cancelamento bem-sucedido (antes do match genérico de "cancel")
    if (/assinatura cancelada|renovação automática foi desligada|acesso premium até/i.test(msg)) {
        return 'success';
    }
    if (/recebido|sucesso|concluído|ativo|aberta|aberto|pagamento confirmado/i.test(msg)) {
        return 'success';
    }
    if (/falha|erro|indispon|impossível|não foi|invalid|não encontramos|não foi possível/i.test(msg)) {
        return 'error';
    }
    if (/checkout cancelado|pagamento cancelado|expir/i.test(msg)) return 'warn';
    if (/permite|permita|aguarda|entra|entre|escolhe|escolha|ainda não/i.test(msg)) return 'warn';
    return 'info';
}

function statusTitleFor(tone, customTitle) {
    if (customTitle) return customTitle;
    if (tone === 'success') return siteT('Tudo certo');
    if (tone === 'error') return siteT('Algo deu errado');
    if (tone === 'warn') return siteT('Atenção');
    return siteT('Aviso');
}

function statusIconFor(tone) {
    if (tone === 'success') return '✓';
    if (tone === 'error') return '!';
    if (tone === 'warn') return '⚠';
    return 'ℹ';
}

function closeStatusModal() {
    const modal = document.getElementById('statusModal');
    if (!modal) return;
    modal.classList.remove('is-visible', 'is-success', 'is-error', 'is-warn', 'is-info');
    modal.setAttribute('aria-hidden', 'true');
}

let topToastTimer = null;
let topToastHideTimer = null;

function hideTopToast() {
    const toast = document.getElementById('topToast');
    if (!toast) return;
    toast.classList.remove('is-visible');
    toast.classList.add('is-leaving');
    clearTimeout(topToastHideTimer);
    topToastHideTimer = setTimeout(() => {
        toast.classList.remove('is-leaving');
        toast.setAttribute('aria-hidden', 'true');
    }, 360);
}

function showTopToast(message) {
    const toast = document.getElementById('topToast');
    const textEl = document.getElementById('topToastText');
    if (!toast || !textEl) return;
    clearTimeout(topToastTimer);
    clearTimeout(topToastHideTimer);
    textEl.textContent = siteT(String(message || ''));
    toast.classList.remove('is-leaving');
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');
    topToastTimer = setTimeout(hideTopToast, 3000);
}

function showStatusPopup(message, options = {}) {
    const modal = document.getElementById('statusModal');
    const titleEl = document.getElementById('statusModalTitle');
    const textEl = document.getElementById('statusModalText');
    const iconEl = document.getElementById('statusModalIcon');
    if (!modal || !titleEl || !textEl) return;
    // O tom é inferido do texto original (PT) antes de traduzir a mensagem.
    const tone = options.tone || inferStatusTone(message);
    modal.classList.remove('is-success', 'is-error', 'is-warn', 'is-info');
    modal.classList.add('is-visible', `is-${tone}`);
    modal.setAttribute('aria-hidden', 'false');
    titleEl.textContent = statusTitleFor(tone, options.title ? siteT(options.title) : '');
    textEl.textContent = siteT(String(message || ''));
    if (iconEl) iconEl.textContent = statusIconFor(tone);
}

function showBillingBanner(message) {
    showStatusPopup(message);
}

function setAuthWaiting(visible) {
    const overlay = document.getElementById('authWaitingOverlay');
    if (!overlay) return;
    overlay.classList.toggle('is-visible', !!visible);
    overlay.setAttribute('aria-hidden', visible ? 'false' : 'true');
    if (!visible && authPopupPoll) {
        clearInterval(authPopupPoll);
        authPopupPoll = null;
    }
}

function setButtonLoading(btn, loading) {
    if (!btn) return;
    if (loading) {
        if (!btn.dataset.htmlBackup) {
            btn.dataset.htmlBackup = btn.innerHTML;
        }
        if (!btn.dataset.labelBackup) {
            btn.dataset.labelBackup = btn.textContent.trim();
        }
        btn.classList.add('is-loading');
        btn.setAttribute('aria-busy', 'true');
        btn.innerHTML = `<span class="btn-spinner" aria-hidden="true"></span><span class="sr-only">${siteT('Carregando…')}</span>`;
        return;
    }
    btn.classList.remove('is-loading');
    btn.removeAttribute('aria-busy');
    if (btn.dataset.htmlBackup) {
        btn.innerHTML = btn.dataset.htmlBackup;
        delete btn.dataset.htmlBackup;
        return;
    }
    const backup = btn.dataset.labelBackup;
    if (backup) {
        btn.textContent = backup;
        delete btn.dataset.labelBackup;
    }
}

function setBillingBusy(busy, label, activeBtnId) {
    billingBusy = !!busy;
    const ids = ['btnCheckoutUser', 'btnCheckoutGuild', 'btnManageBilling', 'navManagePlanBtn', 'guildInviteDoneBtn', 'guildInviteAgainBtn'];
    ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.disabled = billingBusy;
        const shouldSpin = billingBusy && (
            activeBtnId ? id === activeBtnId : !!label
        );
        if (shouldSpin) setButtonLoading(el, true);
        else if (!billingBusy) setButtonLoading(el, false);
        else if (el.classList.contains('is-loading') && activeBtnId && id !== activeBtnId) {
            setButtonLoading(el, false);
        }
    });
    if (!billingBusy) updateBillingCtas(lastAuthSnapshot);
}

function updateBillingCtas(state) {
    const authenticated = !!(state && state.authenticated);
    const isPremium = !!(state && state.isPremium);
    const checkoutBtn = document.getElementById('btnCheckoutUser');
    const manageBtn = document.getElementById('btnManageBilling');
    const navManageBtn = document.getElementById('navManagePlanBtn');
    const navManageDivider = document.getElementById('navManagePlanDivider');
    const guildBtn = document.getElementById('btnCheckoutGuild');

    if (manageBtn) {
        manageBtn.hidden = !(authenticated && isPremium);
        manageBtn.disabled = billingBusy || manageBtn.hidden;
        if (!billingBusy && !manageBtn.classList.contains('is-loading')) {
            manageBtn.dataset.labelBackup = siteT('Cancelar assinatura');
            if (!manageBtn.textContent.trim() || manageBtn.querySelector('.btn-spinner')) {
                manageBtn.textContent = siteT('Cancelar assinatura');
            }
        }
    }
    if (navManageBtn) {
        const showManage = authenticated && isPremium;
        navManageBtn.hidden = !showManage;
        if (navManageDivider) navManageDivider.hidden = !showManage;
    }
    if (checkoutBtn) {
        if (authenticated && isPremium) {
            checkoutBtn.hidden = true;
            setButtonLoading(checkoutBtn, false);
        } else {
            checkoutBtn.hidden = false;
            if (!billingBusy) {
                setButtonLoading(checkoutBtn, false);
                checkoutBtn.textContent = siteT('Assinar Premium');
                checkoutBtn.dataset.labelBackup = siteT('Assinar Premium');
            }
            checkoutBtn.disabled = billingBusy;
        }
    }
    if (guildBtn) {
        guildBtn.disabled = billingBusy;
        if (!billingBusy) {
            setButtonLoading(guildBtn, false);
            if (!guildBtn.dataset.labelBackup) guildBtn.dataset.labelBackup = siteT('Assinar para servidor');
            if (!guildBtn.querySelector('.btn-spinner')) {
                guildBtn.textContent = guildBtn.dataset.labelBackup || siteT('Assinar para servidor');
            }
        }
    }
}

function escapeHtml(value) {
    return String(value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function applyUserBanner(user) {
    const banner = document.getElementById('navUserBanner');
    if (!banner) return;
    banner.classList.remove('has-image', 'has-color');
    banner.style.backgroundImage = '';
    banner.style.backgroundColor = '';
    if (user && user.banner_url) {
        banner.classList.add('has-image');
        banner.style.backgroundImage = `url("${String(user.banner_url).replace(/"/g, '')}")`;
        return;
    }
    if (user && user.banner_color) {
        banner.classList.add('has-color');
        banner.style.backgroundColor = String(user.banner_color);
    }
}

function setLoggedInUi(user, premium) {
    const loginBtn = document.getElementById('navLoginBtn');
    const chip = document.getElementById('navUserChip');
    const avatar = document.getElementById('navUserAvatar');
    const menuAvatar = document.getElementById('navUserMenuAvatar');
    const nameEl = document.getElementById('navUserName');
    const planEl = document.getElementById('navUserPlan');
    if (!chip || !avatar || !nameEl || !planEl) return;

    const label = user.display_name || user.username || 'Conta Discord';
    const isPremium = !!(premium && premium.enabled);
    const src = user.avatar_url || DEFAULT_AVATAR;
    avatar.src = src;
    avatar.alt = label;
    if (menuAvatar) {
        menuAvatar.src = src;
        menuAvatar.alt = label;
    }
    nameEl.textContent = label;
    const wasPremium = !!(lastAuthSnapshot && lastAuthSnapshot.isPremium);
    planEl.textContent = isPremium ? 'Premium' : 'Conta gratuita';
    planEl.classList.toggle('is-premium', isPremium);
    if (isPremium && !wasPremium) {
        planEl.classList.remove('plan-just-upgraded');
        // retrigger animation
        void planEl.offsetWidth;
        planEl.classList.add('plan-just-upgraded');
        window.setTimeout(() => planEl.classList.remove('plan-just-upgraded'), 1200);
    }
    applyUserBanner(user);
    if (loginBtn) loginBtn.style.display = 'none';
    chip.classList.add('is-visible');
    lastAuthSnapshot = { authenticated: true, isPremium };
    updateBillingCtas(lastAuthSnapshot);
}

function setLoggedOutUi() {
    const loginBtn = document.getElementById('navLoginBtn');
    const chip = document.getElementById('navUserChip');
    if (loginBtn) loginBtn.style.display = 'inline-flex';
    if (chip) chip.classList.remove('is-visible');
    closeNavUserMenu();
    applyUserBanner(null);
    lastAuthSnapshot = { authenticated: false, isPremium: false };
    updateBillingCtas(lastAuthSnapshot);
}

function closeNavUserMenu() {
    const menu = document.getElementById('navUserMenu');
    const trigger = document.getElementById('navUserTrigger');
    if (menu) menu.hidden = true;
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
}

function toggleNavUserMenu() {
    const menu = document.getElementById('navUserMenu');
    const trigger = document.getElementById('navUserTrigger');
    if (!menu || !trigger) return;
    const open = menu.hidden;
    menu.hidden = !open;
    trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function guildIconUrl(guild) {
    if (guild && guild.icon && guild.guild_id) {
        return `https://cdn.discordapp.com/icons/${guild.guild_id}/${guild.icon}.png?size=128`;
    }
    return '';
}

function guildInitial(name) {
    const text = String(name || '?').trim();
    return (text.charAt(0) || '?').toUpperCase();
}

function botInviteUrl(guildId) {
    const params = new URLSearchParams({
        client_id: ARIA_BOT_CLIENT_ID,
        permissions: ARIA_BOT_PERMISSIONS,
        integration_type: '0',
        scope: 'bot',
    });
    if (guildId) {
        params.set('guild_id', String(guildId));
        params.set('disable_guild_select', 'true');
    }
    return `https://discord.com/oauth2/authorize?${params.toString()}`;
}

function setGuildModalVisible(visible) {
    const modal = document.getElementById('guildModal');
    if (!modal) return;
    modal.classList.toggle('is-visible', !!visible);
    modal.setAttribute('aria-hidden', visible ? 'false' : 'true');
    if (!visible) {
        pendingInviteGuild = null;
        showGuildPickView();
    }
}

function showGuildPickView() {
    const pick = document.getElementById('guildModalPickView');
    const invite = document.getElementById('guildModalInviteView');
    if (pick) pick.hidden = false;
    if (invite) invite.hidden = true;
}

function showGuildInviteView(guild) {
    const pick = document.getElementById('guildModalPickView');
    const invite = document.getElementById('guildModalInviteView');
    const hint = document.getElementById('guildModalInviteHint');
    const title = document.getElementById('guildModalInviteTitle');
    if (pick) pick.hidden = true;
    if (invite) invite.hidden = false;
    const name = (guild && guild.name) || 'servidor';
    if (title) title.textContent = siteT('Adicione a ARIA');
    if (hint) {
        const template = guildFlowPurpose === 'invite'
            ? 'A ARIA ainda não está em “{name}”. Abra o Discord, adicione-a e volte aqui.'
            : 'A ARIA ainda não está em “{name}”. Abra o Discord, adicione-a e volte aqui para continuar o pagamento.';
        hint.textContent = siteT(template).replace('{name}', name);
    }
}

function renderGuildBalloons(guilds) {
    const grid = document.getElementById('guildBalloonGrid');
    const empty = document.getElementById('guildModalEmpty');
    if (!grid) return;
    cachedGuilds = Array.isArray(guilds) ? guilds : [];
    if (!cachedGuilds.length) {
        grid.innerHTML = '';
        if (empty) empty.hidden = false;
        return;
    }
    if (empty) empty.hidden = true;
    grid.innerHTML = cachedGuilds.map((g) => {
        const name = escapeHtml(g.name || g.guild_id);
        const ready = !!g.aria_present;
        const icon = guildIconUrl(g);
        const avatarHtml = icon
            ? `<img class="guild-balloon-avatar" src="${escapeHtml(icon)}" alt="" loading="lazy">`
            : `<span class="guild-balloon-avatar guild-balloon-fallback" aria-hidden="true">${escapeHtml(guildInitial(g.name))}</span>`;
        return `
            <button type="button" class="guild-balloon ${ready ? 'is-ready' : ''}" data-guild-id="${escapeHtml(g.guild_id)}" title="${name}">
                ${avatarHtml}
                <span class="guild-balloon-name">${name}</span>
            </button>
        `;
    }).join('');
}

function openBotInvite(guildId) {
    const url = botInviteUrl(guildId);
    const popup = window.open(url, '_blank');
    if (!popup || popup.closed) {
        window.location.href = url;
    }
}

async function onGuildBalloonClick(guildId) {
    const guild = cachedGuilds.find((g) => String(g.guild_id) === String(guildId));
    if (!guild) return;
    if (guild.aria_present) {
        setGuildModalVisible(false);
        if (guildFlowPurpose === 'invite') {
            showTopToast('A ARIA já está nesse servidor.');
            return;
        }
        await startGuildCheckout(guild.guild_id);
        return;
    }
    pendingInviteGuild = guild;
    ariaApi.setPendingGuildId(guild.guild_id);
    showGuildInviteView(guild);
    openBotInvite(guild.guild_id);
}

async function recheckGuildAfterInvite() {
    const guildId = (pendingInviteGuild && pendingInviteGuild.guild_id) || ariaApi.getPendingGuildId();
    if (!guildId || billingBusy) return;
    setBillingBusy(true, null, 'guildInviteDoneBtn');
    try {
        let match = null;
        for (let attempt = 0; attempt < 6; attempt += 1) {
            const data = await ariaApi.guilds();
            const guilds = (data.guilds || []).filter((g) => g.can_manage);
            renderGuildBalloons(guilds);
            match = guilds.find((g) => String(g.guild_id) === String(guildId)) || null;
            if (match && match.aria_present) break;
            match = null;
            if (attempt < 5) await new Promise((resolve) => setTimeout(resolve, 2000));
        }
        if (match && match.aria_present) {
            const purpose = guildFlowPurpose;
            const doneGuildId = match.guild_id;
            ariaApi.setPendingGuildId('');
            pendingInviteGuild = null;
            setGuildModalVisible(false);
            setBillingBusy(false);
            await promptSiteRatingAfterInvite(match.name || 'servidor');
            if (purpose === 'checkout') {
                await startGuildCheckout(doneGuildId);
            } else {
                showTopToast('ARIA adicionada ao servidor.');
            }
            return;
        }
        showGuildInviteView(match || pendingInviteGuild || { guild_id: guildId, name: 'servidor' });
        showBillingBanner('Ainda não detectei a ARIA nesse servidor. Confirme o convite e tente de novo.');
    } catch (err) {
        showBillingBanner(friendlyBillingError(err, 'Falha ao verificar o servidor.'));
    } finally {
        setBillingBusy(false);
    }
}

async function refreshAuthUi() {
    const loginBtn = document.getElementById('navLoginBtn');
    const chip = document.getElementById('navUserChip');
    if (!loginBtn && !chip) return null;
    try {
        const me = await ariaApi.me();
        if (me.authenticated && me.user) {
            setLoggedInUi(me.user, me.premium);
        } else {
            setLoggedOutUi();
        }
        return me;
    } catch (_) {
        setLoggedOutUi();
        return null;
    }
}

function notifyOpenerAuth(payload) {
    if (!window.opener || window.opener.closed) return false;
    try {
        window.opener.postMessage({ type: ARIA_AUTH_MSG, ...payload }, window.location.origin);
        return true;
    } catch (_) {
        return false;
    }
}

function isMobileAuthContext() {
    try {
        if (window.matchMedia && window.matchMedia('(max-width: 820px)').matches) return true;
    } catch (_) { /* ignore */ }
    return /Android|iPhone|iPad|iPod|Mobile|Opera Mini|IEMobile/i.test(navigator.userAgent || '');
}

function requireLoginThen(action) {
    ariaApi.setPendingAction(action);
    if (action === 'invite_guild') {
        showBillingBanner('Entre com Discord para escolher o servidor e adicionar a ARIA.');
    } else {
        const pricing = document.getElementById('pricing');
        if (pricing) pricing.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showBillingBanner('Entre com Discord para continuar. Depois seguimos para o pagamento.');
    }
    startDiscordLogin();
}

function startDiscordLogin() {
    const url = ariaApi.loginUrl();
    // Mobile: mesma aba (popup costuma falhar). Desktop: nova aba com opener.
    if (isMobileAuthContext()) {
        setAuthWaiting(true);
        window.location.assign(url);
        return;
    }
    authPopupRef = window.open(url, '_blank');
    const opened = !!(authPopupRef && !authPopupRef.closed);
    if (!opened) {
        showBillingBanner('Permita pop-ups para autenticar, ou o login abre nesta aba.');
        window.location.assign(url);
        return;
    }
    setAuthWaiting(true);
    if (authPopupPoll) clearInterval(authPopupPoll);
    authPopupPoll = setInterval(() => {
        if (!authPopupRef || authPopupRef.closed) {
            clearInterval(authPopupPoll);
            authPopupPoll = null;
            setAuthWaiting(false);
        }
    }, 700);
}

async function startUserCheckout() {
    if (billingBusy) return;
    setBillingBusy(true, 'Abrindo…', 'btnCheckoutUser');
    try {
        const me = await ariaApi.me();
        if (!me.authenticated) {
            setBillingBusy(false);
            requireLoginThen('checkout_user');
            return;
        }
        if (me.premium && me.premium.enabled) {
            ariaApi.setPendingAction('');
            setBillingBusy(false);
            showBillingBanner('Você já tem ARIA Premium ativo.');
            await refreshAuthUi();
            return;
        }
        const session = await ariaApi.checkoutUser();
        const url = session && (session.checkout_url || session.url);
        if (!url) throw new Error('A API não devolveu o link do checkout Asaas.');
        ariaApi.setPendingAction('');
        setBillingBusy(false);
        openCheckoutModal(url, { expectPremium: true, title: 'Assinar ARIA Premium' });
    } catch (err) {
        setBillingBusy(false);
        const msg = friendlyBillingError(err, 'Não foi possível iniciar o checkout.');
        if (/401|unauthor|não autentic|not authenticated|login/i.test(String(err && err.message ? err.message : err))) {
            ariaApi.setToken('');
            requireLoginThen('checkout_user');
            return;
        }
        showBillingBanner(msg);
    }
}

async function openGuildPicker(purpose = 'checkout') {
    if (billingBusy) return;
    guildFlowPurpose = purpose === 'invite' ? 'invite' : 'checkout';
    const loginAction = guildFlowPurpose === 'invite' ? 'invite_guild' : 'checkout_guild';
    setBillingBusy(true, null, guildFlowPurpose === 'checkout' ? 'btnCheckoutGuild' : null);
    try {
        const me = await ariaApi.me();
        if (!me.authenticated) {
            setBillingBusy(false);
            requireLoginThen(loginAction);
            return;
        }
        const data = await ariaApi.guilds();
        const manageable = (data.guilds || []).filter((g) => g.can_manage);
        if (!manageable.length) {
            showBillingBanner('Nenhum servidor com permissão de administrador encontrado.');
            return;
        }
        const title = document.getElementById('guildModalTitle');
        const pickHint = document.querySelector('#guildModalPickView .guild-modal-hint');
        if (title) {
            title.textContent = siteT(
                guildFlowPurpose === 'invite' ? 'Onde adicionar a ARIA?' : 'Escolha o servidor'
            );
        }
        if (pickHint) {
            pickHint.textContent = siteT(
                guildFlowPurpose === 'invite'
                    ? 'Escolha um servidor em que você é administrador para adicionar a ARIA.'
                    : 'Selecione um servidor onde você tem permissão de administrador.'
            );
        }
        renderGuildBalloons(manageable);
        showGuildPickView();
        setGuildModalVisible(true);
        ariaApi.setPendingAction('');
    } catch (err) {
        const msg = String(err && err.message ? err.message : err);
        if (/401|unauthor|não autentic|not authenticated|login/i.test(msg)) {
            ariaApi.setToken('');
            requireLoginThen(loginAction);
            return;
        }
        showBillingBanner(friendlyBillingError(err, 'Falha ao listar servidores.'));
    } finally {
        setBillingBusy(false);
    }
}

async function startGuildCheckout(guildId) {
    if (billingBusy || !guildId) return;
    setBillingBusy(true, 'Abrindo…', 'btnCheckoutGuild');
    try {
        const session = await ariaApi.checkoutGuild(guildId);
        const url = session && (session.checkout_url || session.url);
        if (!url) throw new Error('A API não devolveu o link do checkout Asaas.');
        ariaApi.setPendingAction('');
        ariaApi.setPendingGuildId('');
        setGuildModalVisible(false);
        setBillingBusy(false);
        openCheckoutModal(url, { expectPremium: true, title: 'Assinar ARIA Server' });
    } catch (err) {
        setBillingBusy(false);
        showBillingBanner(friendlyBillingError(err, 'Não foi possível iniciar o checkout do servidor.'));
    }
}

function stopCheckoutWatchers() {
    if (checkoutPollTimer) {
        clearInterval(checkoutPollTimer);
        checkoutPollTimer = null;
    }
}

function closeCheckoutModal({ keepExternal } = {}) {
    const modal = document.getElementById('checkoutModal');
    const frame = document.getElementById('checkoutFrame');
    if (!modal) return;
    stopCheckoutWatchers();
    modal.classList.remove('is-visible', 'is-success');
    modal.setAttribute('aria-hidden', 'true');
    if (frame) {
        frame.removeAttribute('src');
        frame.classList.remove('is-ready');
    }
    checkoutActiveUrl = '';
    checkoutCelebrated = false;
    if (!keepExternal && checkoutExternalWin && !checkoutExternalWin.closed) {
        try { checkoutExternalWin.close(); } catch (_) { /* ignore */ }
    }
    checkoutExternalWin = null;
    document.body.style.overflow = '';
}

function showCheckoutSuccessUi() {
    const modal = document.getElementById('checkoutModal');
    const chrome = document.getElementById('checkoutModalChrome');
    const success = document.getElementById('checkoutSuccess');
    const check = document.getElementById('checkoutCheck');
    if (!modal || !success) return;
    stopCheckoutWatchers();
    if (chrome) chrome.hidden = true;
    success.hidden = false;
    modal.classList.add('is-success', 'is-visible');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (check) {
        check.classList.remove('is-animating');
        void check.offsetWidth;
        check.classList.add('is-animating');
    }
    if (checkoutExternalWin && !checkoutExternalWin.closed) {
        try { checkoutExternalWin.close(); } catch (_) { /* ignore */ }
        checkoutExternalWin = null;
    }
}

async function celebrateCheckoutSuccess() {
    if (checkoutCelebrated) return true;
    try {
        const me = await ariaApi.me();
        if (checkoutExpectPremium && !(me && me.premium && me.premium.enabled)) {
            return false;
        }
        checkoutCelebrated = true;
        showCheckoutSuccessUi();
        await refreshAuthUi();
        return true;
    } catch (_) {
        return false;
    }
}

function showCheckoutActivationPending() {
    const message = document.querySelector("#checkoutFallback .checkout-modal-copy");
    if (message) {
        message.textContent = siteT("Pagamento recebido. Estamos liberando seu Premium — esta tela atualiza sozinha.");
    }
}

function openCheckoutExternalWindow(url) {
    const w = 520;
    const h = 720;
    const left = Math.max(0, Math.round((window.screen.width - w) / 2));
    const top = Math.max(0, Math.round((window.screen.height - h) / 2));
    checkoutExternalWin = window.open(
        url,
        'aria_asaas_checkout',
        `popup=yes,width=${w},height=${h},left=${left},top=${top},noopener=no`
    );
    return checkoutExternalWin;
}

function showCheckoutFallback() {
    const fallback = document.getElementById('checkoutFallback');
    const loader = document.getElementById('checkoutLoader');
    const frame = document.getElementById('checkoutFrame');
    if (loader) loader.classList.add('is-hidden');
    if (frame) frame.classList.remove('is-ready');
    if (fallback) fallback.hidden = false;
}

function openCheckoutModal(url, options = {}) {
    const modal = document.getElementById('checkoutModal');
    const frame = document.getElementById('checkoutFrame');
    const loader = document.getElementById('checkoutLoader');
    const fallback = document.getElementById('checkoutFallback');
    const chrome = document.getElementById('checkoutModalChrome');
    const success = document.getElementById('checkoutSuccess');
    const titleEl = document.getElementById('checkoutModalTitle');
    if (!modal || !frame) {
        window.location.href = url;
        return;
    }

    checkoutExpectPremium = options.expectPremium !== false;
    checkoutActiveUrl = url;
    checkoutCelebrated = false;
    stopCheckoutWatchers();

    if (titleEl && options.title) titleEl.textContent = options.title;
    if (chrome) chrome.hidden = false;
    if (success) success.hidden = true;
    // O Checkout Asaas não deve ser renderizado em iframe: a página hospedada
    // pelo Asaas pode recusar esse contexto com "Unauthorized". O modal fica
    // como ponte visual, e o pagamento abre na janela própria do Asaas.
    if (fallback) {
        fallback.hidden = false;
        const message = fallback.querySelector('.checkout-modal-copy');
        const button = fallback.querySelector('button');
        if (message) message.textContent = siteT('O Asaas precisa abrir o pagamento em uma janela própria por segurança.');
        if (button) button.textContent = siteT('Abrir pagamento seguro');
    }
    modal.classList.remove('is-success');
    modal.classList.add('is-visible');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Nunca atribuir o link do Asaas ao iframe. Mesmo que o navegador aceite o
    // carregamento, o checkout hospedado pode recusá-lo por política de origem.
    if (loader) {
        loader.classList.add('is-hidden');
        loader.setAttribute('aria-hidden', 'true');
    }
    if (frame) {
        frame.removeAttribute('src');
        frame.classList.remove('is-ready');
        frame.hidden = true;
    }

    // Poll Premium enquanto o modal estiver aberto
    checkoutPollTimer = window.setInterval(async () => {
        if (!checkoutExpectPremium) return;
        try {
            const me = await ariaApi.me();
            if (me && me.premium && me.premium.enabled) {
                await celebrateCheckoutSuccess();
            }
        } catch (_) { /* ignore */ }
    }, 2500);
}

async function handleBillingBridgeMessage(event) {
    if (event && event.origin && event.origin !== window.location.origin) return;
    const data = event && event.data;
    if (!data || data.source !== 'aria-billing') return;
    const billing = data.billing;
    if (billing === 'success') {
        if (window.opener && !window.opener.closed) {
            try {
                window.opener.postMessage({ source: 'aria-billing', billing }, window.location.origin);
                window.close();
                return;
            } catch (_) { /* continue in this window */ }
        }
        const activated = await celebrateCheckoutSuccess();
        if (!activated) showCheckoutActivationPending();
        return;
    }
    if (billing === 'cancel' || billing === 'expired') {
        closeCheckoutModal();
        showStatusPopup(
            billing === 'expired'
                ? 'O link de pagamento expirou. Inicie o checkout novamente.'
                : 'Checkout cancelado. Nenhuma cobrança foi feita.',
            {
                tone: 'warn',
                title: billing === 'expired' ? 'Checkout expirado' : 'Pagamento cancelado',
            }
        );
    }
}

async function openBillingPortal(sourceBtnId) {
    if (billingBusy) return;
    const activeId = sourceBtnId || 'btnManageBilling';
    setBillingBusy(true, 'Cancelando…', activeId);
    try {
        const me = await ariaApi.me();
        if (!me.authenticated) {
            showBillingBanner('Entre com Discord para gerenciar a assinatura.');
            return;
        }
        if (!(me.premium && me.premium.enabled)) {
            showBillingBanner('Você ainda não tem uma assinatura ativa para cancelar.');
            await refreshAuthUi();
            return;
        }
        const ok = window.confirm(
            siteT('Cancelar a renovação automática? Você continua com Premium até o fim do período já pago.')
        );
        if (!ok) return;
        const result = await ariaApi.cancelSubscription();
        const until = result && result.access_until;
        let msg = siteT('Assinatura cancelada. A renovação automática foi desligada.');
        if (until) {
            try {
                const d = new Date(until);
                if (!Number.isNaN(d.getTime())) {
                    msg += ` ${siteT('Acesso Premium até')} ${d.toLocaleDateString(window.ariaI18n?.locale || 'pt-BR')}.`;
                }
            } catch (_) { /* ignore */ }
        }
        showStatusPopup(msg, {
            tone: 'success',
            title: 'Assinatura cancelada',
        });
        await refreshAuthUi();
    } catch (err) {
        showBillingBanner(friendlyBillingError(err, 'Não foi possível cancelar a assinatura.'));
    } finally {
        setBillingBusy(false);
    }
}

async function resumePendingAction() {
    const action = ariaApi.getPendingAction();
    if (!action || billingBusy) return;
    if (action === 'checkout_user') {
        showBillingBanner('Login concluído. Abrindo o checkout…');
        await startUserCheckout();
        return;
    }
    if (action === 'checkout_guild') {
        showBillingBanner('Login concluído. Escolha o servidor para assinar.');
        await openGuildPicker('checkout');
        return;
    }
    if (action === 'invite_guild') {
        showBillingBanner('Login concluído. Escolha o servidor para adicionar a ARIA.');
        await openGuildPicker('invite');
        return;
    }
    ariaApi.setPendingAction('');
}

async function onAuthSuccess(token) {
    if (token) ariaApi.setToken(token);
    setAuthWaiting(false);
    await refreshAuthUi();
    await resumePendingAction();
}

window.addEventListener('message', async (event) => {
    if (event.origin !== window.location.origin) return;
    const data = event.data;
    if (!data || data.type !== ARIA_AUTH_MSG) return;
    if (data.token) {
        showTopToast('Login com Discord concluído.');
        await onAuthSuccess(data.token);
        return;
    }
    if (data.auth === 'error' || data.auth === 'invalid_state') {
        setAuthWaiting(false);
        ariaApi.setPendingAction('');
        showBillingBanner('Falha no login com Discord.');
    }
});

document.getElementById('navLoginBtn')?.addEventListener('click', (event) => {
    event.preventDefault();
    startDiscordLogin();
});

document.getElementById('navUserTrigger')?.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    toggleNavUserMenu();
});

document.getElementById('navLogoutBtn')?.addEventListener('click', async (event) => {
    event.preventDefault();
    closeNavUserMenu();
    try {
        await ariaApi.logout();
        await refreshAuthUi();
        showTopToast('Sessão encerrada.');
    } catch (err) {
        showBillingBanner(friendlyBillingError(err, 'Falha ao sair.'));
    }
});

document.getElementById('navManagePlanBtn')?.addEventListener('click', async (event) => {
    event.preventDefault();
    await openBillingPortal('navManagePlanBtn');
    closeNavUserMenu();
});

document.addEventListener('click', (event) => {
    const chip = document.getElementById('navUserChip');
    if (!chip || !chip.contains(event.target)) closeNavUserMenu();
});

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeNavUserMenu();
    closeStatusModal();
    const checkout = document.getElementById('checkoutModal');
    if (checkout && checkout.classList.contains('is-visible')) {
        closeCheckoutModal();
        return;
    }
    const modal = document.getElementById('guildModal');
    if (modal && modal.classList.contains('is-visible')) setGuildModalVisible(false);
});

document.getElementById('statusModalOk')?.addEventListener('click', () => {
    closeStatusModal();
});

document.getElementById('statusModalBackdrop')?.addEventListener('click', () => {
    closeStatusModal();
});

document.getElementById('checkoutModalClose')?.addEventListener('click', () => {
    closeCheckoutModal();
});

document.getElementById('checkoutModalBackdrop')?.addEventListener('click', () => {
    closeCheckoutModal();
});

document.getElementById('checkoutSuccessOk')?.addEventListener('click', () => {
    closeCheckoutModal();
});

document.getElementById('checkoutOpenExternal')?.addEventListener('click', () => {
    if (!checkoutActiveUrl) return;
    const win = openCheckoutExternalWindow(checkoutActiveUrl);
    if (!win) {
        showBillingBanner('Permita pop-ups para concluir o pagamento.');
        return;
    }
    const fallback = document.getElementById('checkoutFallback');
    if (fallback) {
        const message = fallback.querySelector('.checkout-modal-copy');
        if (message) message.innerHTML = `${siteT('Finalize o pagamento na janela aberta.')}<br>${siteT('Esta tela atualiza sozinha quando confirmar.')}`;
    }
});

window.addEventListener('message', handleBillingBridgeMessage);

document.getElementById('authWaitingCancel')?.addEventListener('click', () => {
    setAuthWaiting(false);
    ariaApi.setPendingAction('');
    try { if (authPopupRef && !authPopupRef.closed) authPopupRef.close(); } catch (_) { /* ignore */ }
    authPopupRef = null;
});

document.getElementById('btnCheckoutUser')?.addEventListener('click', () => {
    startUserCheckout();
});

document.getElementById('btnManageBilling')?.addEventListener('click', () => {
    openBillingPortal('btnManageBilling');
});

document.getElementById('btnCheckoutGuild')?.addEventListener('click', () => {
    openGuildPicker();
});

document.getElementById('guildModalClose')?.addEventListener('click', () => {
    setGuildModalVisible(false);
});

document.getElementById('guildModalBackdrop')?.addEventListener('click', () => {
    setGuildModalVisible(false);
});

document.getElementById('guildBalloonGrid')?.addEventListener('click', async (event) => {
    const btn = event.target.closest('.guild-balloon');
    if (!btn) return;
    const guildId = btn.getAttribute('data-guild-id');
    if (!guildId) return;
    await onGuildBalloonClick(guildId);
});

if (cursor && !prefersCoarse) {
    document.getElementById('guildBalloonGrid')?.addEventListener('mouseover', (event) => {
        if (event.target.closest('.guild-balloon')) cursor.classList.add('hover');
    });
    document.getElementById('guildBalloonGrid')?.addEventListener('mouseout', (event) => {
        if (event.target.closest('.guild-balloon')) cursor.classList.remove('hover');
    });
}

document.getElementById('guildInviteAgainBtn')?.addEventListener('click', () => {
    const guildId = (pendingInviteGuild && pendingInviteGuild.guild_id) || ariaApi.getPendingGuildId();
    if (guildId) openBotInvite(guildId);
});

document.getElementById('guildInviteDoneBtn')?.addEventListener('click', () => {
    recheckGuildAfterInvite();
});

// Estado inicial dos CTAs (Gerenciar escondido até haver Premium).
updateBillingCtas({ authenticated: false, isPremium: false });
initDynamicStats();

(async function handleBillingQuery() {
    const params = new URLSearchParams(window.location.search);
    const auth = params.get('auth');
    const billing = params.get('billing');
    const handoffCode = params.get('code');
    const legacySession = params.get('session');
    const isAuthPopup = !!(window.opener && !window.opener.closed);

    let exchangedToken = '';
    if (handoffCode) {
        try {
            const exchanged = await ariaApi.request('/api/auth/exchange', {
                method: 'POST',
                body: JSON.stringify({ code: handoffCode }),
            });
            if (exchanged && exchanged.token) {
                exchangedToken = exchanged.token;
                ariaApi.setToken(exchanged.token);
            }
        } catch (err) {
            if (isAuthPopup) {
                notifyOpenerAuth({ auth: 'error' });
                window.close();
                return;
            }
            showBillingBanner(friendlyBillingError(err, 'Falha ao concluir o login com Discord.'));
        }
    } else if (legacySession) {
        exchangedToken = legacySession;
        ariaApi.setToken(legacySession);
    }

    if (isAuthPopup && (exchangedToken || auth === 'success' || auth === 'error' || auth === 'invalid_state')) {
        notifyOpenerAuth({
            auth: auth || (exchangedToken ? 'success' : 'error'),
            token: exchangedToken || undefined,
        });
        setTimeout(() => { try { window.close(); } catch (_) { /* ignore */ } }, 120);
        return;
    }

    if (auth === 'success') showTopToast('Login com Discord concluído.');
    if (auth === 'error' || auth === 'invalid_state') {
        ariaApi.setPendingAction('');
        showStatusPopup('Falha no login com Discord.', { tone: 'error', title: 'Login falhou' });
    }
    if (billing === 'success') {
        if (window.opener && !window.opener.closed) {
            try {
                window.opener.postMessage({ source: 'aria-billing', billing }, window.location.origin);
                window.close();
                return;
            } catch (_) { /* continue in this window */ }
        }
        await celebrateCheckoutSuccess();
    }
    if (billing === 'cancel') {
        if (window.opener && !window.opener.closed) {
            try {
                window.opener.postMessage({ source: 'aria-billing', billing }, window.location.origin);
                window.close();
                return;
            } catch (_) { /* continue in this window */ }
        }
        showStatusPopup('Checkout cancelado. Nenhuma cobrança foi feita.', {
            tone: 'warn',
            title: 'Pagamento cancelado',
        });
    }
    if (billing === 'expired') {
        if (window.opener && !window.opener.closed) {
            try {
                window.opener.postMessage({ source: 'aria-billing', billing }, window.location.origin);
                window.close();
                return;
            } catch (_) { /* continue in this window */ }
        }
        showStatusPopup('O link de pagamento expirou. Inicie o checkout novamente.', {
            tone: 'warn',
            title: 'Checkout expirado',
        });
    }
    if (billing === 'portal') {
        showStatusPopup('Assinatura gerenciada. Se você cancelou, o Premium segue até o fim do período pago.', {
            tone: 'info',
            title: 'Assinatura',
        });
    }

    if (auth || billing || handoffCode || legacySession) {
        const clean = new URL(window.location.href);
        clean.searchParams.delete('auth');
        clean.searchParams.delete('billing');
        clean.searchParams.delete('session');
        clean.searchParams.delete('code');
        clean.searchParams.delete('state');
        window.history.replaceState({}, '', clean.pathname + clean.search + clean.hash);
    }
    await refreshAuthUi();
    if (exchangedToken || auth === 'success') {
        await resumePendingAction();
    }
})();

/* ══════════════════════════════════════
   SISTEMA DE PESQUISA DE COMANDOS
══════════════════════════════════════ */
const searchInput = document.getElementById('cmdSearch');
const commandsSection = document.getElementById('commands');
const allCmdItems = document.querySelectorAll('.command-item');
const noResultsMsg = document.getElementById('no-results');

if (searchInput && commandsSection) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();

        if (term.length > 0) {
            commandsSection.classList.add('searching');
            let hasMatch = false;

            allCmdItems.forEach(item => {
                const textContent = item.textContent.toLowerCase();
                if (textContent.includes(term)) {
                    item.classList.add('match');
                    item.classList.add('visible');
                    hasMatch = true;
                } else {
                    item.classList.remove('match');
                }
            });

            if (noResultsMsg) noResultsMsg.style.display = hasMatch ? 'none' : 'block';
        } else {
            commandsSection.classList.remove('searching');
            allCmdItems.forEach(item => item.classList.remove('match'));
            if (noResultsMsg) noResultsMsg.style.display = 'none';
        }
    });
}

/* ══════════════════════════════════════
   SITE2: CATÁLOGO, NAVEGAÇÃO ATIVA E NOVOS ALVOS DA PATINHA
══════════════════════════════════════ */
(function setupSite2Navigation() {
    const sectionLinks = [...document.querySelectorAll('#primaryNav a[href^="#"]')];
    const sections = sectionLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (sections.length && sectionLinks.length && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (!visible) return;
            sectionLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === `#${visible.target.id}`);
            });
        }, { rootMargin: '-30% 0px -58% 0px', threshold: [0.05, 0.25, 0.5] });
        sections.forEach((section) => observer.observe(section));
    }

    document.querySelectorAll('[data-command-tab]').forEach((link) => {
        link.addEventListener('click', () => {
            const tab = document.querySelector(`.cmd-tab[data-target="${link.dataset.commandTab}"]`);
            if (!tab) return;
            window.setTimeout(() => tab.click(), 0);
        });
    });

    if (!cursor || prefersCoarse) return;
    const pawEllipses = document.querySelectorAll('#pawSvg ellipse');
    document.querySelectorAll('.discord, .discord-msg, .discord-mock, .catalog-grid a, details, .final-cta, .plan-compare, .feature-story, .command-item').forEach((el) => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            pawEllipses.forEach((node) => node.setAttribute('fill', '#FFB347'));
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            pawEllipses.forEach((node) => node.setAttribute('fill', '#FF9A6C'));
        });
    });
})();

// Imagem de fundo fixa: opacidade proporcional à parte da seção de Recursos visível na tela (teto 0.22)
(function () {
    const art = document.getElementById('featuresBgArt');
    const section = document.getElementById('features');
    if (!art || !section) return;
    let queued = false;
    function update() {
        queued = false;
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight || 1;
        const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
        art.style.opacity = (Math.min(1, visible / vh) * 0.22).toFixed(3); // 100% da seção = 0.22 (antes 0.16)
    }
    function request() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(update);
    }
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
})();


/* ── Popup de estrelas (após login + adicionar a Aria) ── */
const SITE_RATING_KEY = 'aria_site_rating';
const RATING_HINTS = {
    1: 'Péssimo',
    2: 'Ruim',
    3: 'Ok',
    4: 'Bom',
    5: 'Excelente',
};
let ratingSelectedScore = 0;
let ratingBusy = false;
let ratingResolve = null;
let ratingGuildName = '';

function readStoredSiteRating() {
    try {
        const score = Number(localStorage.getItem(SITE_RATING_KEY));
        return Number.isInteger(score) && score >= 1 && score <= 5 ? score : null;
    } catch (_) {
        return null;
    }
}

function saveStoredSiteRating(score) {
    try { localStorage.setItem(SITE_RATING_KEY, String(score)); } catch (_) { /* ignore */ }
}

function setRatingStarsVisual(score, hoverScore = 0) {
    const hot = hoverScore || score;
    document.querySelectorAll('#ratingStars .rating-star').forEach((btn) => {
        const value = Number(btn.dataset.score);
        const active = value <= score;
        const lit = value <= hot;
        btn.classList.toggle('is-active', active);
        btn.classList.toggle('is-hot', lit);
        btn.setAttribute('aria-checked', value === score ? 'true' : 'false');
    });
    const hint = document.getElementById('ratingStarsHint');
    if (hint) {
        const label = RATING_HINTS[hoverScore || score];
        hint.textContent = label ? siteT(label) : '';
    }
    const submit = document.getElementById('ratingSubmitBtn');
    if (submit) submit.disabled = !(score >= 1 && score <= 5) || ratingBusy;
}

function setRatingModalVisible(visible) {
    const modal = document.getElementById('ratingModal');
    if (!modal) return;
    modal.classList.toggle('is-visible', !!visible);
    modal.setAttribute('aria-hidden', visible ? 'false' : 'true');
    document.body.style.overflow = visible ? 'hidden' : '';
}

function finishRatingPrompt() {
    setRatingModalVisible(false);
    const resolve = ratingResolve;
    ratingResolve = null;
    if (resolve) resolve();
}

function promptSiteRatingAfterInvite(guildName) {
    if (!document.getElementById('ratingModal')) return Promise.resolve();
    if (readStoredSiteRating() != null) return Promise.resolve();

    ratingSelectedScore = 0;
    ratingBusy = false;
    ratingGuildName = guildName || '';
    setRatingStarsVisual(0);
    const copy = document.getElementById('ratingModalCopy');
    if (copy) {
        copy.textContent = siteT('A Aria entrou em “{name}”. Como foi a experiência?')
            .replace('{name}', guildName || 'servidor');
    }
    const topgg = document.getElementById('ratingTopggHint');
    if (topgg) topgg.hidden = true;
    const submit = document.getElementById('ratingSubmitBtn');
    if (submit) {
        submit.disabled = true;
        submit.textContent = siteT('Enviar');
    }
    setRatingModalVisible(true);

    return new Promise((resolve) => {
        ratingResolve = resolve;
    });
}

(() => {
    const modal = document.getElementById('ratingModal');
    const stars = document.getElementById('ratingStars');
    if (!modal || !stars) return;

    stars.addEventListener('mouseover', (event) => {
        const btn = event.target.closest('.rating-star');
        if (!btn || ratingBusy) return;
        setRatingStarsVisual(ratingSelectedScore, Number(btn.dataset.score));
    });
    stars.addEventListener('mouseleave', () => {
        if (ratingBusy) return;
        setRatingStarsVisual(ratingSelectedScore);
    });
    stars.addEventListener('click', (event) => {
        const btn = event.target.closest('.rating-star');
        if (!btn || ratingBusy) return;
        ratingSelectedScore = Number(btn.dataset.score);
        setRatingStarsVisual(ratingSelectedScore);
    });

    document.getElementById('ratingSkipBtn')?.addEventListener('click', () => {
        if (ratingBusy) return;
        finishRatingPrompt();
    });
    document.getElementById('ratingModalClose')?.addEventListener('click', () => {
        if (ratingBusy) return;
        finishRatingPrompt();
    });
    document.getElementById('ratingModalBackdrop')?.addEventListener('click', () => {
        if (ratingBusy) return;
        finishRatingPrompt();
    });

    document.getElementById('ratingSubmitBtn')?.addEventListener('click', async () => {
        if (ratingBusy || ratingSelectedScore < 1 || ratingSelectedScore > 5) return;
        ratingBusy = true;
        setRatingStarsVisual(ratingSelectedScore);
        const submit = document.getElementById('ratingSubmitBtn');
        if (submit) {
            submit.disabled = true;
            submit.textContent = siteT('Enviando…');
        }
        try {
            await ariaApi.request('/api/site-rating', {
                method: 'POST',
                body: JSON.stringify({
                    score: ratingSelectedScore,
                    guild_name: ratingGuildName || undefined,
                }),
            });
            saveStoredSiteRating(ratingSelectedScore);
            ratingBusy = false;
            const copy = document.getElementById('ratingModalCopy');
            if (copy) copy.textContent = siteT('Obrigada pela nota!');
            const topgg = document.getElementById('ratingTopggHint');
            if (topgg) topgg.hidden = false;
            if (submit) {
                submit.disabled = true;
                submit.textContent = siteT('Pronto');
            }
            setTimeout(() => finishRatingPrompt(), 1400);
        } catch (_) {
            ratingBusy = false;
            if (submit) {
                submit.disabled = false;
                submit.textContent = siteT('Enviar');
            }
            showTopToast('Não deu pra enviar a nota agora. Tenta de novo em instantes.');
            setRatingStarsVisual(ratingSelectedScore);
        }
    });
})();

/* Adicionar ao Discord sempre pede login antes de abrir o convite. */
document.querySelectorAll('a.btn[href*="oauth2/authorize"]').forEach((link) => {
    link.addEventListener('click', async (event) => {
        event.preventDefault();
        await openGuildPicker('invite');
    });
});

/* ── Cookies: aviso inicial e popup de recusa ── */
(() => {
    const KEY = 'aria_cookie_consent';
    const banner = document.getElementById('cookieBanner');
    const sad = document.getElementById('cookieSad');
    const sadOk = document.getElementById('cookieSadOk');
    if (!banner || !sad || !sadOk) return;
    const read = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
    const save = (value) => { try { localStorage.setItem(KEY, value); } catch (_) { /* ignore */ } };
    const closeSad = () => {
        sad.hidden = true;
        document.removeEventListener('keydown', onKey);
    };
    const onKey = (event) => { if (event.key === 'Escape') closeSad(); };
    if (!read()) banner.hidden = false;
    document.getElementById('cookieAccept').addEventListener('click', () => {
        save('accepted');
        banner.hidden = true;
    });
    document.getElementById('cookieReject').addEventListener('click', () => {
        save('rejected');
        banner.hidden = true;
        sad.hidden = false;
        document.addEventListener('keydown', onKey);
        sadOk.focus();
    });
    sadOk.addEventListener('click', closeSad);
})();
