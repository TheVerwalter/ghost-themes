/**
 * Orbit Theme Script
 */

document.addEventListener('DOMContentLoaded', () => {

    // Theme setup based on data attribute on <html>
    const htmlElement = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');

    const setTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('orbit_theme', theme);
    };

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('orbit_theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setTheme('dark');
    } else {
        setTheme('light');
    }

    // Toggle handling
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            setTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // Share buttons generic handler
    const shareBtns = document.querySelectorAll('.share-btn');
    shareBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const url = btn.getAttribute('data-url');
            if (navigator.share) {
                navigator.share({
                    title: document.title,
                    url: url
                }).catch(error => {
                    if (error.name !== 'AbortError') {
                        console.warn('Unable to share this post.', error);
                    }
                });
            } else if (navigator.clipboard) {
                navigator.clipboard.writeText(url).then(() => {
                    alert('Link copied to clipboard');
                }).catch(error => {
                    console.warn('Unable to copy the post URL.', error);
                });
            }
        });
    });

});
