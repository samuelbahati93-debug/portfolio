const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
const themeIcon = document.querySelector('#theme-icon');

// Open/close mobile menu
menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
};

// Apply saved theme on page load
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

// Switch between light and dark theme
themeIcon.onclick = () => {
    document.body.classList.toggle('dark');

    const isDark = document.body.classList.contains('dark');
    themeIcon.classList.toggle('fa-moon', !isDark);
    themeIcon.classList.toggle('fa-sun', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
};