const ADMIN_PASSWORD = 'ayush123';

const ICON_SVG = {
    nexus: `<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/></svg>`,
    github: `<svg viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.165c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.807 5.625-5.48 5.92.43.372.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.97.24 2.428.403a4.9 4.9 0 0 1 1.771 1.153 4.9 4.9 0 0 1 1.153 1.772c.163.457.35 1.257.403 2.427.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.403 2.428a4.9 4.9 0 0 1-1.153 1.772 4.9 4.9 0 0 1-1.771 1.152c-.457.163-1.257.35-2.428.403-1.265.058-1.645.07-4.85.07s-3.585-.012-4.85-.07c-1.17-.054-1.97-.24-2.428-.403a4.9 4.9 0 0 1-1.772-1.152 4.9 4.9 0 0 1-1.152-1.772c-.163-.457-.35-1.257-.403-2.428C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.054-1.17.24-1.97.403-2.427a4.9 4.9 0 0 1 1.152-1.772 4.9 4.9 0 0 1 1.772-1.153c.457-.163 1.257-.35 2.427-.403 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.277.058-2.148.261-2.913.558a7.06 7.06 0 0 0-2.552 1.662A7.06 7.06 0 0 0 .558 4.884C.261 5.649.058 6.52 0 7.797.014 9.077 0 9.485 0 12c0 3.259.014 3.668.072 4.948.058 1.277.261 2.148.558 2.913a7.06 7.06 0 0 0 1.662 2.552 7.06 7.06 0 0 0 2.552 1.662c.765.297 1.636.5 2.913.558C8.333 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.277-.058 2.148-.261 2.913-.558a7.06 7.06 0 0 0 2.552-1.662 7.06 7.06 0 0 0 1.662-2.552c.297-.765.5-1.636.558-2.913.058-1.28.072-1.689.072-4.948 0-3.259-.014-3.667-.072-4.947-.058-1.277-.261-2.148-.558-2.913a7.06 7.06 0 0 0-1.662-2.552 7.06 7.06 0 0 0-2.552-1.662C19.148.261 18.277.058 17 0 15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`,
    telegram: `<svg viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 1 0 24 12 12 12 0 0 0 11.944 0zM18.72 8.054l-2.02 9.52c-.146.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.6l-2.963-.924c-.643-.204-.657-.643.136-.953l11.57-4.46c.537-.194 1.006.13.832.95l-.045-.16z"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zM17.08 19.77h1.834L6.964 4.128H4.994L17.08 19.77z"/></svg>`,
    youtube: `<svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    discord: `<svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.1 18.079.11 18.1.13 18.115a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`
};

function getIconSVG(name) {
    return ICON_SVG[name] || ICON_SVG.nexus;
}

let adminUnlocked = false;

// Small helper: only binds the listener if the element actually exists, and
// never lets a bad handler crash and take the rest of admin.js down with it.
function on(id, event, handler) {
    try {
        const el = document.getElementById(id);
        if (!el) { console.error('[admin] element #' + id + ' not found, skipping'); return; }
        el.addEventListener(event, (...args) => {
            try { handler(...args); }
            catch (err) {
                console.error('[admin] handler for #' + id + ' failed:', err);
                if (typeof showToast === 'function') showToast('⚠️ Something went wrong in the admin panel, but the site is fine.');
            }
        });
    } catch (err) {
        console.error('[admin] failed to bind #' + id, err);
    }
}

on('adminFab', 'click', () => {
    document.getElementById('adminPanel').classList.add('open');
    document.getElementById('adminOverlay').classList.add('open');
});

function closeAdmin() {
    const panel = document.getElementById('adminPanel');
    const overlay = document.getElementById('adminOverlay');
    if (panel) panel.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
}

on('adminClose', 'click', closeAdmin);
on('adminOverlay', 'click', closeAdmin);

on('adminLogin', 'click', handleLogin);
on('adminPassword', 'keydown', e => {
    if (e.key === 'Enter') handleLogin();
});

function handleLogin() {
    const val = document.getElementById('adminPassword').value;
    if (val === ADMIN_PASSWORD) {
        adminUnlocked = true;
        document.getElementById('adminAuth').style.display = 'none';
        document.getElementById('adminContent').style.display = 'block';
        try {
            populateAdminFields();
        } catch (err) {
            console.error('[admin] populateAdminFields failed:', err);
            showToast('⚠️ Some admin fields could not load, but you can still use the panel.');
        }
    } else {
        const err = document.getElementById('adminError');
        err.textContent = 'Wrong password :/';
        err.style.display = 'block';
    }
}

document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        try {
            document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.admin-tab-pane').forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            const pane = document.getElementById('tab-' + tab.dataset.tab);
            if (pane) pane.classList.add('active');
        } catch (err) {
            console.error('[admin] tab switch failed:', err);
        }
    });
});

function populateAdminFields() {
    const d = window.siteData;

    document.getElementById('editSiteName').value         = d.siteName;
    document.getElementById('editPhrases').value          = d.twPhrases.join('\n');
    document.getElementById('editHeroBtn').value          = d.heroBtnText;
    document.getElementById('editSectionTitle').value     = d.sectionTitle;
    document.getElementById('editFooterTagline').value    = d.footerTagline;
    document.getElementById('editFooterCopy').value       = d.footerCopy;
    document.getElementById('editRandomMessages').value   = d.randomMessages.join('\n');
    document.getElementById('adminPfpPreview').src        = d.profilePic;

    const ov = d.overlayDark != null ? d.overlayDark : 67;
    document.getElementById('overlaySlider').value        = ov;
    document.getElementById('overlaySliderVal').textContent = ov + '%';

    document.getElementById('editVideoUrl').value         = d.videoSrc || 'video/anime.mp4';

    renderAdminCards();
    renderAdminLinks();
}

on('pfpUpload', 'change', function () {
    const file = this.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onerror = () => showToast('⚠️ Could not read that image file.');
    reader.onload = e => {
        try {
            const src = e.target.result;
            const preview = document.getElementById('adminPfpPreview');
            const live = document.getElementById('profilePic');
            if (preview) preview.src = src;
            if (live) live.src = src;
            window.siteData.profilePic = src;
            saveSiteData(window.siteData);
            showToast('Profile picture updated!');
        } catch (err) {
            console.error('[admin] pfp upload failed:', err);
            showToast('⚠️ Could not update profile picture.');
        }
    };
    reader.readAsDataURL(file);
});

on('pfpUrlBtn', 'click', () => {
    const url = document.getElementById('pfpUrl').value.trim();
    if (!url) return;
    document.getElementById('profilePic').src = url;
    document.getElementById('adminPfpPreview').src = url;
    window.siteData.profilePic = url;
    saveSiteData(window.siteData);
    showToast('Profile picture updated!');
});

document.addEventListener('DOMContentLoaded', () => {
    try {
        const slider = document.getElementById('overlaySlider');
        if (slider) {
            slider.addEventListener('input', () => {
                const v = slider.value;
                const label = document.getElementById('overlaySliderVal');
                if (label) label.textContent = v + '%';
                document.documentElement.style.setProperty('--overlay-dark', (v / 100).toFixed(2));
            });
        }
    } catch (err) { console.error('[admin] overlay slider setup failed:', err); }

    try {
        const videoUpload = document.getElementById('videoUpload');
        if (videoUpload) {
            videoUpload.addEventListener('change', function () {
                const file = this.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onerror = () => showToast('⚠️ Could not read that video file.');
                reader.onload = e => {
                    try {
                        const src = e.target.result;
                        const urlField = document.getElementById('editVideoUrl');
                        if (urlField) urlField.value = src;
                        const vid = document.getElementById('bgVideo');
                        if (vid) {
                            vid.src = src;
                            vid.load();
                            vid.play().catch(() => {});
                        }
                        window.siteData.videoSrc = src;
                        saveSiteData(window.siteData);
                        showToast('Video updated!');
                    } catch (err) {
                        console.error('[admin] video upload failed:', err);
                        showToast('⚠️ Could not update video. Background video keeps playing as-is.');
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    } catch (err) { console.error('[admin] video upload setup failed:', err); }
});

window.applyOverlayDark = function () {
    const val = parseInt(document.getElementById('overlaySlider').value, 10);
    document.documentElement.style.setProperty('--overlay-dark', (val / 100).toFixed(2));
    window.siteData.overlayDark = val;
    saveSiteData(window.siteData);
    showToast('Overlay darkness saved!');
};

window.applyVideoUrl = function () {
    const url = document.getElementById('editVideoUrl').value.trim();
    if (!url) return;
    const vid = document.getElementById('bgVideo');
    if (vid) {
        vid.src = url;
        vid.load();
        vid.play().catch(() => {});
    }
    window.siteData.videoSrc = url;
    saveSiteData(window.siteData);
    showToast('Video source updated!');
};

window.applyNameTitle = function () {
    const val = document.getElementById('editSiteName').value.trim();
    if (!val) return;
    window.siteData.siteName = val;
    saveSiteData(window.siteData);
    showToast('Name updated — reload to see full effect');
};

window.applyPhrases = function () {
    const lines = document.getElementById('editPhrases').value
        .split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return;
    window.siteData.twPhrases = lines;
    saveSiteData(window.siteData);
    
    window._twPhrases = lines;
    showToast('Phrases saved!');
};

window.applyHeroBtn = function () {
    const val = document.getElementById('editHeroBtn').value.trim();
    if (!val) return;
    document.getElementById('heroBtn').textContent = val;
    window.siteData.heroBtnText = val;
    saveSiteData(window.siteData);
    showToast('Hero button updated!');
};

window.applySectionTitle = function () {
    const val = document.getElementById('editSectionTitle').value.trim();
    if (!val) return;
    document.getElementById('sectionTitle').textContent = val;
    window.siteData.sectionTitle = val;
    saveSiteData(window.siteData);
    showToast('Section title updated!');
};

window.applyFooterTagline = function () {
    const val = document.getElementById('editFooterTagline').value.trim();
    if (!val) return;
    document.getElementById('footerTagline').textContent = val;
    window.siteData.footerTagline = val;
    saveSiteData(window.siteData);
    showToast('Footer tagline updated!');
};

window.applyFooterCopy = function () {
    const val = document.getElementById('editFooterCopy').value.trim();
    if (!val) return;
    document.getElementById('footerCopy').textContent = val;
    window.siteData.footerCopy = val;
    saveSiteData(window.siteData);
    showToast('Footer copy updated!');
};

window.applyRandomMessages = function () {
    const lines = document.getElementById('editRandomMessages').value
        .split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return;
    window.siteData.randomMessages = lines;
    window._randomMessages = lines;
    saveSiteData(window.siteData);
    showToast('Messages saved!');
};

function renderAdminCards() {
    const list = document.getElementById('adminCardsList');
    list.innerHTML = '';
    window.siteData.cards.forEach((card, i) => {
        const div = document.createElement('div');
        div.className = 'admin-card-item';
        div.innerHTML = `
            <div class="admin-card-header">
                <span class="admin-card-index">#${i + 1}</span>
                <input type="text" value="${escHtml(card.title)}" class="admin-input admin-card-title" data-index="${i}" placeholder="Card Title">
                <button class="admin-btn-danger" onclick="deleteCard(${i})">✕</button>
            </div>
            <textarea class="admin-textarea admin-card-html" data-index="${i}" rows="5" placeholder="Inner HTML content...">${escHtml(card.html)}</textarea>
            <button class="admin-btn-secondary" style="margin-top:6px" onclick="saveCard(${i})">Save Card</button>
        `;
        list.appendChild(div);
    });
}

window.saveCard = function (i) {
    const titleEl = document.querySelector('.admin-card-title[data-index="' + i + '"]');
    const htmlEl  = document.querySelector('.admin-card-html[data-index="' + i + '"]');
    if (!titleEl || !htmlEl) {
        showToast('Could not find card fields, save aborted.');
        return;
    }
    if (!window.siteData.cards[i]) {
        showToast('Card no longer exists, refresh admin panel.');
        return;
    }
    const newTitle = titleEl.value.trim();
    const newHtml  = htmlEl.value;
    if (!newTitle && !newHtml.trim()) {
        showToast('Card is empty, save aborted to avoid losing content.');
        return;
    }
    window.siteData.cards[i].title = newTitle;
    window.siteData.cards[i].html  = newHtml;
    saveSiteData(window.siteData);
    renderAccordion();
    rebindAccordion();
    showToast('Card saved!');
};

window.deleteCard = function (i) {
    window.siteData.cards.splice(i, 1);
    saveSiteData(window.siteData);
    renderAdminCards();
    renderAccordion();
    rebindAccordion();
    showToast('Card removed!');
};

window.addNewCard = function () {
    window.siteData.cards.push({
        id:    'card_' + Date.now(),
        title: 'New Card',
        html:  '<p>Your content here…</p>'
    });
    saveSiteData(window.siteData);
    renderAdminCards();
    renderAccordion();
    rebindAccordion();
    showToast('New card added!');
};

function renderAdminLinks() {
    const list = document.getElementById('adminLinksList');
    list.innerHTML = '';
    window.siteData.socialLinks.forEach((link, i) => {
        const div = document.createElement('div');
        div.className = 'admin-card-item';
        div.innerHTML = `
            <div class="admin-card-header">
                <span class="admin-card-index">#${i + 1}</span>
                <input type="text" value="${escHtml(link.icon)}" class="admin-input admin-link-icon" data-index="${i}" placeholder="Icon name (github, telegram...)">
                <button class="admin-btn-danger" onclick="deleteLink(${i})">✕</button>
            </div>
            <div class="admin-input-row" style="margin-top:6px">
                <input type="text" value="${escHtml(link.title)}" class="admin-input admin-link-title" data-index="${i}" placeholder="Label">
                <input type="text" value="${escHtml(link.href)}" class="admin-input admin-link-href" data-index="${i}" placeholder="https://...">
            </div>
            <button class="admin-btn-secondary" style="margin-top:6px" onclick="saveLink(${i})">Save Link</button>
        `;
        list.appendChild(div);
    });
}

window.saveLink = function (i) {
    const iconEl  = document.querySelector('.admin-link-icon[data-index="' + i + '"]');
    const titleEl = document.querySelector('.admin-link-title[data-index="' + i + '"]');
    const hrefEl  = document.querySelector('.admin-link-href[data-index="' + i + '"]');
    if (!iconEl || !titleEl || !hrefEl || !window.siteData.socialLinks[i]) {
        showToast('Could not find link fields, save aborted.');
        return;
    }
    window.siteData.socialLinks[i].icon  = iconEl.value.trim();
    window.siteData.socialLinks[i].title = titleEl.value.trim();
    window.siteData.socialLinks[i].href  = hrefEl.value.trim();
    saveSiteData(window.siteData);
    renderFooterLinks();
    showToast('Link saved!');
};

window.deleteLink = function (i) {
    window.siteData.socialLinks.splice(i, 1);
    saveSiteData(window.siteData);
    renderAdminLinks();
    renderFooterLinks();
    showToast('Link removed!');
};

window.addNewLink = function () {
    window.siteData.socialLinks.push({ id: 'link_' + Date.now(), icon: 'github', title: 'New Link', href: 'https://' });
    saveSiteData(window.siteData);
    renderAdminLinks();
    renderFooterLinks();
    showToast('New link added!');
};

window.renderAccordion = function () {
    const container = document.getElementById('accordionContainer');
    if (!container) return;
    container.innerHTML = window.siteData.cards.map(card => `
        <div class="acc-item">
            <button class="acc-btn glass">
                <span>${escHtml(card.title)}</span>
                <span class="acc-icon">+</span>
            </button>
            <div class="acc-content">
                <div class="acc-inner">${card.html}</div>
            </div>
        </div>
    `).join('');
};

window.renderFooterLinks = function () {
    const container = document.getElementById('footerIcons');
    if (!container) return;
    container.innerHTML = window.siteData.socialLinks.map(link => `
        <a class="ft-icon-link" href="${escHtml(link.href)}" target="_blank" rel="noopener" title="${escHtml(link.title)}">
            ${getIconSVG(link.icon)}
        </a>
    `).join('');
};

window.rebindAccordion = function () {
    document.querySelectorAll('.acc-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const isActive = btn.classList.contains('active');
            document.querySelectorAll('.acc-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.acc-content').forEach(c => { c.style.maxHeight = null; });
            if (!isActive) {
                btn.classList.add('active');
                const inner = content.querySelector('.acc-inner');
                content.style.maxHeight = (inner.offsetHeight + 20) + 'px';
            }
        });
    });
};

function showToast(msg) {
    let t = document.getElementById('adminToast');
    if (!t) {
        t = document.createElement('div');
        t.id = 'adminToast';
        t.className = 'admin-toast';
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove('show'), 2500);
}

function escHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
