(function () {
    'use strict';

    try {
        const CONFIG = {
            folder: 'video/',
            prefix: 'anime_',
            ext: '.mp4',
            count: 5,
            videoElId: 'bgVideo',
            storageKey: 'ayush_video_playlist_state',
            loadTimeoutMs: 4000
        };

        function fileFor(n) {
            return CONFIG.folder + CONFIG.prefix + n + CONFIG.ext;
        }

        function loadState() {
            try {
                const raw = localStorage.getItem(CONFIG.storageKey);
                if (raw) return JSON.parse(raw);
            } catch (e) {}
            return { currentIndex: 1 };
        }

        function saveState(state) {
            try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(state)); } catch (e) {}
        }

        const state = loadState();
        let videoEl = null;
        let userInteracted = false;
        let fallbackSrc = null;
        let attempts = 0;
        let loadTimer = null;
        let requestToken = 0;

        function getVideoEl() {
            if (!videoEl) videoEl = document.getElementById(CONFIG.videoElId);
            return videoEl;
        }

        function nextIndex(n) {
            const next = n + 1;
            return next > CONFIG.count ? 1 : next;
        }

        function clearLoadTimer() {
            if (loadTimer) {
                clearTimeout(loadTimer);
                loadTimer = null;
            }
        }

        function playIndex(n) {
            const el = getVideoEl();
            if (!el) return;

            attempts++;
            if (attempts > CONFIG.count + 1) {
                useFallback();
                return;
            }

            const myToken = ++requestToken;
            clearLoadTimer();

            state.currentIndex = n;
            saveState(state);

            el.muted = !userInteracted;
            el.loop = false;
            el.src = fileFor(n);
            el.load();

            loadTimer = setTimeout(function () {
                if (myToken !== requestToken) return;
                advanceFrom(n);
            }, CONFIG.loadTimeoutMs);

            const attemptPlay = function () {
                if (myToken !== requestToken) return;
                clearLoadTimer();
                attempts = 0;
                const p = el.play();
                if (p && p.catch) {
                    p.catch(function () {
                        if (!el.muted) {
                            el.muted = true;
                            el.play().catch(function () {
                                advanceFrom(n);
                            });
                        } else {
                            advanceFrom(n);
                        }
                    });
                }
                if (userInteracted && el.muted) {
                    el.muted = false;
                }
            };

            el.addEventListener('canplay', attemptPlay, { once: true });
        }

        function advanceFrom(n) {
            playIndex(nextIndex(n));
        }

        function useFallback() {
            const el = getVideoEl();
            if (!el || !fallbackSrc) return;
            clearLoadTimer();
            el.src = fallbackSrc;
            el.loop = true;
            el.muted = !userInteracted;
            el.load();
            el.play().catch(function () {});
        }

        function onVideoError() {
            clearLoadTimer();
            advanceFrom(state.currentIndex);
        }

        function onVideoEnded() {
            attempts = 0;
            advanceFrom(state.currentIndex);
        }

        // NOTE: we deliberately do NOT treat the 'stalled' event as a failure.
        // 'stalled' fires for normal, harmless reasons (tab/UI interactions,
        // brief buffering, main-thread jank from clicks) and does not mean the
        // video is broken. Reacting to it by skipping to another file was
        // causing playback to interrupt/reset (and lose audio) on every click.
        function onVideoStalled() {
            const el = getVideoEl();
            if (!el) return;
            // Only treat as a real problem if the video is truly stuck with
            // no data at all after a real delay. Give it a moment to recover
            // on its own first (most 'stalled' events resolve by themselves).
            setTimeout(function () {
                if (el.readyState === 0 && el.networkState === 3) {
                    advanceFrom(state.currentIndex);
                }
            }, 6000);
        }

        function unlockAudioOnce() {
            if (userInteracted) return;
            userInteracted = true;
            const el = getVideoEl();
            if (el) {
                el.muted = false;
                el.play().catch(function () {});
            }
            document.removeEventListener('click', unlockAudioOnce);
            document.removeEventListener('touchstart', unlockAudioOnce);
            document.removeEventListener('keydown', unlockAudioOnce);
        }

        function init() {
            const el = getVideoEl();
            if (!el) return;

            const originalSource = el.querySelector('source');
            fallbackSrc = (originalSource && originalSource.src) || el.currentSrc || el.src || 'video/anime.mp4';

            el.addEventListener('error', onVideoError);
            el.addEventListener('ended', onVideoEnded);
            el.addEventListener('stalled', onVideoStalled);

            document.addEventListener('click', unlockAudioOnce);
            document.addEventListener('touchstart', unlockAudioOnce);
            document.addEventListener('keydown', unlockAudioOnce);

            attempts = 0;
            playIndex(state.currentIndex || 1);
        }

        window.VideoPlaylist = {
            playIndex: function (n) {
                n = parseInt(n, 10);
                if (isNaN(n) || n < 1 || n > CONFIG.count) return false;
                attempts = 0;
                playIndex(n);
                return true;
            },
            getCurrentIndex: function () { return state.currentIndex; },
            getCount: function () { return CONFIG.count; },
            fileFor: fileFor
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', init);
        } else {
            init();
        }

    } catch (err) {
        console.error('VideoPlaylist init failed:', err);
    }
})();

(function () {
    try {
        function injectAdminControl() {
            const mediaTab = document.getElementById('tab-media');
            if (!mediaTab || document.getElementById('playlistAdminBlock')) return;

            const count = (window.VideoPlaylist && window.VideoPlaylist.getCount()) || 5;
            const current = (window.VideoPlaylist && window.VideoPlaylist.getCurrentIndex()) || 1;

            const wrap = document.createElement('div');
            wrap.id = 'playlistAdminBlock';
            wrap.style.marginTop = '24px';

            let options = '';
            for (let i = 1; i <= count; i++) {
                options += '<option value="' + i + '"' + (i === current ? ' selected' : '') + '>anime_' + i + '.mp4</option>';
            }

            wrap.innerHTML =
                '<h3 class="admin-section-label">Video Playlist (anime_1..' + count + '.mp4)</h3>' +
                '<p class="admin-hint">Auto-plays in sequence and skips missing files. Pick one to jump to it now.</p>' +
                '<div class="admin-input-row">' +
                '<select id="playlistSelect" class="admin-input">' + options + '</select>' +
                '<button class="admin-btn-primary" id="playlistApplyBtn">Play This</button>' +
                '</div>';

            mediaTab.appendChild(wrap);

            document.getElementById('playlistApplyBtn').addEventListener('click', function () {
                const val = document.getElementById('playlistSelect').value;
                if (window.VideoPlaylist && window.VideoPlaylist.playIndex(val)) {
                    if (typeof showToast === 'function') showToast('Switched to anime_' + val + '.mp4');
                } else if (typeof showToast === 'function') {
                    showToast('Could not switch video.');
                }
            });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', injectAdminControl);
        } else {
            injectAdminControl();
        }

        setTimeout(injectAdminControl, 1500);

    } catch (err) {
        console.error('VideoPlaylist admin hook failed:', err);
    }
})();
