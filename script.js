// Main JavaScript file
console.log('Website loaded successfully!');

// Add smooth scrolling to all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add active class to current page in navigation
const currentLocation = location.href;
const navLinks = document.querySelectorAll('nav a');
const navLength = navLinks.length;

for (let i = 0; i < navLength; i++) {
    if (navLinks[i].href === currentLocation) {
        navLinks[i].classList.add('active');
    }
}
