document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navButtons = document.querySelectorAll('nav button');
    const sections = document.querySelectorAll('.section-content');
    
    // Set the default section to show
    let currentSection = 'introduction';
    
    // Function to switch sections
    function showSection(sectionId) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.add('hidden');
        });
        
        // Show the selected section
        const sectionToShow = document.getElementById(sectionId);
        if (sectionToShow) {
            sectionToShow.classList.remove('hidden');
            currentSection = sectionId;
        }
        
        // Update active button styles
        navButtons.forEach(button => {
            if (button.getAttribute('data-section') === sectionId) {
                button.classList.add('bg-blue-600', 'text-white');
                button.classList.remove('text-gray-500', 'hover:text-gray-900');
            } else {
                button.classList.remove('bg-blue-600', 'text-white');
                button.classList.add('text-gray-500', 'hover:text-gray-900');
            }
        });
        
        // Update URL hash without scrolling
        if (history.pushState) {
            history.pushState(null, null, '#' + sectionId);
        } else {
            window.location.hash = '#' + sectionId;
        }
    }
    
    // Add click event listeners to navigation buttons
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
        });
    });
    
    // Handle back/forward navigation
    window.addEventListener('popstate', function() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            showSection(hash);
        } else {
            showSection('introduction');
        }
    });
    
    // Check URL hash on page load
    const hash = window.location.hash.substring(1);
    if (hash && (hash === 'introduction' || hash === 'goals')) {
        showSection(hash);
    } else {
        showSection('introduction');
    }
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add print button functionality
    const printButton = document.createElement('button');
    printButton.textContent = 'Print Guide';
    printButton.className = 'fixed bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors no-print';
    printButton.addEventListener('click', function() {
        window.print();
    });
    document.body.appendChild(printButton);
});
