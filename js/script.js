window.addEventListener('scroll', function() {
    const heroContent = document.querySelector('.hero-content');
    const heroSection = document.querySelector('.hero');
    const scrollPosition = window.scrollY;
    const heroHeight = heroSection.offsetHeight;
    const aboutSection = document.querySelector('.about-skills-wrapper');
    const contactSection = document.querySelector('.contact-section');
    
    // Calculate when to start fading out hero content
    const fadeStartPoint = heroHeight * 0.3; // Start fading earlier
    const fadeEndPoint = heroHeight * 0.8; // Complete fade by this point
    
    if (scrollPosition < fadeStartPoint) {
        // Hero content fully visible
        heroContent.style.opacity = 1;
        heroContent.style.transform = 'scale(1)';
    } else if (scrollPosition < fadeEndPoint) {
        // Gradual fade out
        const fadeProgress = (scrollPosition - fadeStartPoint) / (fadeEndPoint - fadeStartPoint);
        const opacity = 1 - fadeProgress;
        const scale = 1 - fadeProgress * 0.3;
        heroContent.style.opacity = Math.max(0, opacity);
        heroContent.style.transform = `scale(${Math.max(0.7, scale)})`;
    } else {
        // Hero content completely hidden when scrolled past
        heroContent.style.opacity = 0;
        heroContent.style.transform = 'scale(0.7)';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        once: true, // whether animation should happen only once - while scrolling down
        mirror: false, // whether elements should animate out while scrolling past them
    });
});

// --- Interactive Pirate Map ---
document.addEventListener('click', function(e) {
    // Use .closest() to handle clicks on the icon or title inside the marker
    const marker = e.target.closest('.marker');

    // If the click was not on a marker, hide all details
    if (!marker) {
        document.querySelectorAll('.map-stop.revealed').forEach(stop => {
            stop.classList.remove('revealed');
        });
        return;
    }

    const currentStop = marker.closest('.map-stop');

    // Don't do anything for the treasure spot, its title is enough
    if (currentStop.classList.contains('treasure-spot')) {
        // Hide any other open popups
        document.querySelectorAll('.map-stop.revealed').forEach(stop => {
            stop.classList.remove('revealed');
        });
        return;
    }

    // Check if the current stop is already revealed
    const isAlreadyRevealed = currentStop.classList.contains('revealed');

    // First, hide all other revealed stops
    document.querySelectorAll('.map-stop.revealed').forEach(stop => {
        stop.classList.remove('revealed');
    });

    // If the clicked stop was not already revealed, reveal it
    if (!isAlreadyRevealed) {
        currentStop.classList.add('revealed');
    }
});