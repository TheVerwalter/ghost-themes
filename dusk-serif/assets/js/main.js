/* ============================================
   DUSK SERIF — Theme JavaScript
   ============================================ */

(function () {
    'use strict';

    // --- Theme Toggle (Dark/Light) ---
    const STORAGE_KEY = 'dusk-serif-theme';

    function getPreferredTheme() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) return stored;
        return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);
    }

    // Apply immediately to prevent flash
    applyTheme(getPreferredTheme());

    document.addEventListener('DOMContentLoaded', function () {
        var toggle = document.getElementById('theme-toggle');
        if (toggle) {
            toggle.addEventListener('click', function () {
                var current = document.documentElement.getAttribute('data-theme') || 'dark';
                applyTheme(current === 'dark' ? 'light' : 'dark');
            });
        }

        // --- Reading Progress Bar ---
        var postContent = document.querySelector('.single-post');
        if (postContent) {
            var bar = document.createElement('div');
            bar.className = 'reading-progress';
            document.body.appendChild(bar);

            function updateProgress() {
                var rect = postContent.getBoundingClientRect();
                var total = postContent.offsetHeight - window.innerHeight;
                if (total <= 0) {
                    bar.style.width = '100%';
                    return;
                }
                var progress = Math.min(Math.max((-rect.top / total) * 100, 0), 100);
                bar.style.width = progress + '%';
            }

            window.addEventListener('scroll', updateProgress, { passive: true });
            updateProgress();
        }

        // --- Share Button ---
        var shareBtn = document.getElementById('share-btn');
        if (shareBtn) {
            shareBtn.addEventListener('click', function () {
                var url = this.getAttribute('data-url');
                var title = this.getAttribute('data-title');

                if (navigator.share) {
                    navigator.share({ title: title, url: url }).catch(function (error) {
                        if (error.name !== 'AbortError') {
                            console.warn('Unable to share this post.', error);
                        }
                    });
                } else if (navigator.clipboard) {
                    navigator.clipboard.writeText(url).then(function () {
                        var original = shareBtn.innerHTML;
                        shareBtn.textContent = 'Link kopiert!';
                        setTimeout(function () {
                            shareBtn.innerHTML = original;
                        }, 2000);
                    }).catch(function (error) {
                        console.warn('Unable to copy the post URL.', error);
                    });
                }
            });
        }
    });
})();
