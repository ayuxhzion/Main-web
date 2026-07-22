const SITE_DATA_KEY = 'ayush_site_data';

const DEFAULT_DATA = {
    siteName: 'AYUSH',
    profilePic: 'logo/ayush.jpg',
    heroBtnText: 'Exploree !!',
    sectionTitle: 'ABOUT ME',
    footerTagline: 'Thank You For Visit',
    footerCopy: 'Ayush Yadav 2026-27',
    overlayDark: 67,
    videoSrc: 'video/anime.mp4',

    twPhrases: [
        '#DEAD', '.EXE', '#YADAV', '#404',
        '#ALIVE', '#NULL', '#ERROR'
    ],

    randomMessages: [
        '#user dead', '#system offline', '#porting kill me', '#inactive',
        '#leave everything', '#404 soul not found', '#unknown error detected',
        '#rebooting sys', '#memory corrupted', '#run.exe stopped',
        '#loading life...', '#retrying existence', '#fatal: cloned myself wrong',
        '#system overheat', '#ayush_failed', '#brain_process not responding',
        '#internal server error', '#silent mode enabled', '#restarting hope...',
        '#no signal', '#processing db', '#ayush.exe running',
        '#ghost_mode_active', '#null db', '#lost_in_source_code'
    ],

    cards: [
        {
            id: 'intro',
            title: 'Introduction',
            html: `<p>Hey !! I'm Ayush ( #17 Year Old ) From Up India Part Time developer...</p>
<p id="eventText" class="sub-text"></p>`
        },
        {
            id: 'nexus',
            title: 'Nexus AI',
            html: `<p>Nexus AI - An advanced AI model made by me..</p>
<ul>
  <li>Advanced NLP Processing</li>
  <li>Real-time Response Generation</li>
  <li>Wiki Support Enabled</li>
</ul>
<a href="https://nexx-ayush.vercel.app/" target="_blank" class="nexus-link">Visit Nexus AI →</a>`
        },
        {
            id: 'skills',
            title: 'Stupid Skill',
            html: `<h4>Xiaomi OS Modding</h4>
<ul>
  <li>Setting Modding</li><li>Adding Tweaks</li><li>Adding Spoofs</li>
</ul>
<h4>App Modding</h4>
<ul>
  <li>APK Cracking</li><li>Game Cracking</li><li>Apk Scraping</li>
</ul>
<h4>Web Development</h4>
<ul>
  <li>Full stack Dev</li><li>Web Scraping</li>
</ul>`
        },
        {
            id: 'youtube',
            title: 'YouTube & Editing',
            html: `<ul>
  <li>800k Subscribers (#Deleted)</li>
  <li>3 Years of Editing Experience</li>
  <li><img src="svg/ps.svg" class="soft-icon" alt="Photoshop"> Photoshop</li>
  <li><img src="svg/az.svg" class="soft-icon" alt="After Effects"> After Effects</li>
  <li><img src="svg/pr.svg" class="soft-icon" alt="Premiere Pro"> Premiere Pro</li>
  <li><img src="svg/dv.svg" class="soft-icon" alt="DaVinci Resolve"> DaVinci Resolve</li>
</ul>`
        },
        {
            id: 'langs',
            title: 'Programming Languages',
            html: `<ul>
  <li><i class="devicon-python-plain colored"></i> Python</li>
  <li><i class="devicon-html5-plain colored"></i> HTML</li>
  <li><i class="devicon-css3-plain colored"></i> CSS</li>
  <li><i class="devicon-java-plain colored"></i> Java</li>
  <li><i class="devicon-javascript-plain colored"></i> JS</li>
</ul>`
        },
        {
            id: 'sky',
            title: 'Sky Community',
            html: `<p>Owner and Maintainer of the official Modding Telegram Channel Poco M6 Pro 5G ( #sky )</p>
<p class="sub-text"><span class="rotating-text" id="regionText">India</span></p>`
        }
    ],

    socialLinks: [
        { id: 'nexus',    href: 'https://nexx-ayush.vercel.app/', icon: 'nexus',    title: 'Nexus AI' },
        { id: 'github',   href: 'https://github.com/ayushzion',   icon: 'github',   title: 'GitHub' },
        { id: 'telegram', href: 'https://t.me/ximidev',           icon: 'telegram', title: 'Telegram' },
        { id: 'instagram',href: 'https://t.me/ayush_qm',          icon: 'instagram',title: 'Instagram' }
    ],

    festivals: [
        { name: "New Year",                          date: "2026-01-01" },
        { name: "Republic Day",                      date: "2026-01-26" },
        { name: "Valentine's Day",                   date: "2026-02-14" },
        { name: "Holi",                              date: "2026-03-03" },
        { name: "Eid-ul-Fitr",                       date: "2026-03-20" },
        { name: "April Fool's Day",                  date: "2026-04-01" },
        { name: "Birthday",                          date: "2026-04-07" },
        { name: "Earth Day",                         date: "2026-04-22" },
        { name: "Mother's Day",                      date: "2026-05-10" },
        { name: "Independence Day",                  date: "2026-08-15" },
        { name: "Ayush Birthday",                    date: "2026-08-19" },
        { name: "Raksha Bandhan",                    date: "2026-08-29" },
        { name: "Teacher's Day",                     date: "2026-09-05" },
        { name: "Gandhi Jayanti",                    date: "2026-10-02" },
        { name: "Dussehra",                          date: "2026-10-18" },
        { name: "Diwali",                            date: "2026-11-08" },
        { name: "Children's Day",                    date: "2026-11-14" },
        { name: "Christmas",                         date: "2026-12-25" },
        { name: "New Year's Eve",                    date: "2026-12-31" }
    ]
};

function cloneDefaults() {
    return structuredClone ? structuredClone(DEFAULT_DATA) : JSON.parse(JSON.stringify(DEFAULT_DATA));
}

const arr = (val, fallback) => Array.isArray(val) && val.length ? val : fallback;

function loadSiteData() {
    try {
        const saved = localStorage.getItem(SITE_DATA_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (!parsed || typeof parsed !== 'object') throw new Error('corrupted site data');

            return Object.assign({}, DEFAULT_DATA, parsed, {
                cards:          arr(parsed.cards, DEFAULT_DATA.cards),
                socialLinks:    arr(parsed.socialLinks, DEFAULT_DATA.socialLinks),
                twPhrases:      arr(parsed.twPhrases, DEFAULT_DATA.twPhrases),
                randomMessages: arr(parsed.randomMessages, DEFAULT_DATA.randomMessages),
                festivals:      arr(parsed.festivals, DEFAULT_DATA.festivals),
                overlayDark:    typeof parsed.overlayDark === 'number' ? parsed.overlayDark : DEFAULT_DATA.overlayDark,
                videoSrc:       typeof parsed.videoSrc === 'string' && parsed.videoSrc ? parsed.videoSrc : DEFAULT_DATA.videoSrc
            });
        }
    } catch (e) {
        console.error('[site] saved data was corrupted, using defaults instead:', e);
        // Wipe the bad entry so it doesn't keep breaking future loads.
        try { localStorage.removeItem(SITE_DATA_KEY); } catch (e2) {}
    }
    return cloneDefaults();
}

function saveSiteData(data) {
    try {
        localStorage.setItem(SITE_DATA_KEY, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('[site] could not save admin changes:', e);
        if (typeof showToast === 'function') {
            showToast('⚠️ Could not save changes (storage full or blocked). Site still works, but this edit won\'t persist.');
        }
        return false;
    }
}

function resetSiteData() {
    localStorage.removeItem(SITE_DATA_KEY);
    location.reload();
}

window.siteData = loadSiteData();
