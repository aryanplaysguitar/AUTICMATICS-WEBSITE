document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // Theme Toggle (Circular wipe transition)
    // ==========================================
    const themeToggle = document.getElementById('themeToggle');

    themeToggle.addEventListener('click', () => {
        // Prevent overlapping animations
        if (document.querySelector('.bg-sweep-layer')) return;

        const isDark = document.body.classList.contains('dark-theme');
        const nextTheme = isDark ? 'light-theme' : 'dark-theme';
        
        // Define color values matching our CSS theme variables
        const oldBg = isDark ? '#080b11' : '#f8fafc';
        const newBg = isDark ? '#f8fafc' : '#080b11';

        // Calculate coordinates of themeToggle button center
        const rect = themeToggle.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        // Create the background sweep element
        const sweep = document.createElement('div');
        sweep.className = 'bg-sweep-layer';
        sweep.style.backgroundColor = newBg;
        sweep.style.setProperty('--ripple-x', `${x}px`);
        sweep.style.setProperty('--ripple-y', `${y}px`);

        // Lock current body background color inline to prevent instant flash
        document.body.style.backgroundColor = oldBg;
        
        // Append sweep layer behind content
        document.body.appendChild(sweep);

        // Force reflow and activate sweep animation
        sweep.offsetHeight;
        sweep.classList.add('active');

        // Swap body classes (elements with CSS transitions will fade colors smoothly)
        document.body.classList.replace(isDark ? 'dark-theme' : 'light-theme', nextTheme);

        // Complete transition
        setTimeout(() => {
            document.body.style.backgroundColor = ''; // Release body background lock
            sweep.remove();
        }, 800);
    });

    // ==========================================
    // Mobile Navigation Menu Toggle
    // ==========================================
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    // ==========================================
    // Smart Sensor Tab Switcher
    // ==========================================
    const sensorTabs = document.querySelectorAll('.sensor-tab');
    const sensorPanes = document.querySelectorAll('.sensor-pane');

    sensorTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetSensor = tab.getAttribute('data-sensor');

            sensorTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            sensorPanes.forEach(pane => {
                pane.classList.remove('active');
            });
            
            const activePane = document.getElementById(`sensor-${targetSensor}`);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });

    // ==========================================
    // Automation Scenarios Switcher
    // ==========================================
    const scenarioBtns = document.querySelectorAll('.scenario-btn');
    const scenarioPanels = document.querySelectorAll('.scenario-panel');

    scenarioBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetScenario = btn.getAttribute('data-scenario');

            scenarioBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            scenarioPanels.forEach(panel => {
                panel.classList.remove('active');
            });
            
            const activePanel = document.getElementById(`scen-${targetScenario}`);
            if (activePanel) {
                activePanel.classList.add('active');
            }
        });
    });

    // ==========================================
    // Contact Form Submission (Mock)
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');
    const submitBtn = document.getElementById('submitBtn');
    const resetContact = document.getElementById('resetContact');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Set loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Mock 1.5s server delays
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            contactForm.style.opacity = '0';
            contactForm.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                contactForm.style.display = 'none';
                contactSuccess.style.display = 'flex';
                // Trigger transition
                setTimeout(() => {
                    contactSuccess.classList.add('active');
                }, 50);
            }, 400);

        }, 1500);
    });

    resetContact.addEventListener('click', () => {
        contactSuccess.classList.remove('active');
        
        setTimeout(() => {
            contactSuccess.style.display = 'none';
            contactForm.style.display = 'flex';
            contactForm.reset();
            
            // Remove floating class since inputs are reset
            const inputs = contactForm.querySelectorAll('.form-input');
            inputs.forEach(input => {
                input.removeAttribute('value');
            });

            setTimeout(() => {
                contactForm.style.opacity = '1';
                contactForm.style.transform = 'translateY(0)';
                submitBtn.disabled = false;
            }, 50);
        }, 400);
    });

    // Fix floating label triggers
    const inputs = document.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                input.setAttribute('value', input.value);
            } else {
                input.removeAttribute('value');
            }
        });
    });
});
