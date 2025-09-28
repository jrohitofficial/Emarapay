// Fix for Elementor animations in static environment
// Remove elementor-invisible class from all elements after page load

document.addEventListener('DOMContentLoaded', function() {
    // Remove elementor-invisible class from all elements
    const invisibleElements = document.querySelectorAll('.elementor-invisible');
    invisibleElements.forEach(function(element) {
        element.classList.remove('elementor-invisible');
    });
    
    // Ensure all animated elements are visible
    const animatedElements = document.querySelectorAll('[data-settings*="animation"]');
    animatedElements.forEach(function(element) {
        element.style.visibility = 'visible';
        element.style.opacity = '1';
    });
    
    // Force display for hidden containers
    const hiddenContainers = document.querySelectorAll('.e-con');
    hiddenContainers.forEach(function(container) {
        if (container.style.display === 'none') {
            container.style.display = 'flex';
        }
    });
});

// Also run on window load as backup
window.addEventListener('load', function() {
    const invisibleElements = document.querySelectorAll('.elementor-invisible');
    invisibleElements.forEach(function(element) {
        element.classList.remove('elementor-invisible');
    });
});