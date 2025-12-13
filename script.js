// Modern Portfolio JavaScript
class Portfolio {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupAnimations();
        this.setupFormHandling();
        this.setupVideoHandlers();
    }

    // Navigation Setup
    setupNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Mobile menu toggle
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
                
                // Prevent body scroll when menu is open
                if (navMenu.classList.contains('active')) {
                    document.body.style.overflow = 'hidden';
                } else {
                    document.body.style.overflow = '';
                }
            });
        }

        // Close mobile menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (hamburger && navMenu) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        });

        // Active link highlighting
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('section');
            const scrollPos = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        });
    }

    // Scroll Effects
    setupScrollEffects() {
        // Navbar background on scroll
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                if (window.scrollY > 100) {
                    navbar.style.background = 'rgba(10, 10, 10, 0.95)';
                } else {
                    navbar.style.background = 'rgba(10, 10, 10, 0.8)';
                }
            }
        });
    }

    // Animations
    setupAnimations() {
        // Counter animation for stats
        this.animateCounters();
        
        // Parallax effect for hero background
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const heroBackground = document.querySelector('.hero-background');
            if (heroBackground) {
                heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    animateCounters() {
        const counters = document.querySelectorAll('.stat h4');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalValue = target.textContent;
                    const numericValue = parseInt(finalValue.replace(/\D/g, ''));
                    
                    if (numericValue) {
                        let current = 0;
                        const increment = numericValue / 50;
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= numericValue) {
                                target.textContent = finalValue;
                                clearInterval(timer);
                            } else {
                                target.textContent = Math.floor(current) + finalValue.replace(/\d/g, '');
                            }
                        }, 30);
                    }
                }
            });
        });

        counters.forEach(counter => observer.observe(counter));
    }

    // Form Handling
    setupFormHandling() {
        const form = document.querySelector('.contact-form form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleFormSubmission(form);
            });
        }
    }

    handleFormSubmission(form) {
        const formData = new FormData(form);
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Simulate form submission
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            setTimeout(() => {
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 2000);
        }, 1500);
    }

    // Video Handlers
    setupVideoHandlers() {
        // Setup automatic video play when in viewport
        this.setupAutoPlayVideos();
        
        const videos = document.querySelectorAll('video');
        videos.forEach(video => {
            // Skip autoplay videos (background videos)
            if (video.hasAttribute('autoplay')) {
                return;
            }
            
            // For project videos, use intersection observer instead of hover
            if (video.classList.contains('project-video')) {
                return; // Handled by setupAutoPlayVideos
            }
            
            video.addEventListener('mouseenter', () => {
                video.play().catch(e => console.log('Video play failed:', e));
            });
            
            video.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        });
        
        // Special handling for hero video
        const heroVideo = document.querySelector('.hero-video');
        if (heroVideo) {
            heroVideo.addEventListener('mouseenter', () => {
                heroVideo.style.opacity = '1';
            });
            
            heroVideo.addEventListener('mouseleave', () => {
                heroVideo.style.opacity = '0.7';
            });
        }
        
        // Special handling for featured video
        const featuredVideo = document.getElementById('featuredVideo');
        const playBtn = document.getElementById('playFeaturedBtn');
        
        if (featuredVideo && playBtn) {
            playBtn.addEventListener('click', () => {
                if (featuredVideo.paused) {
                    featuredVideo.play().catch(e => console.log('Video play failed:', e));
                    playBtn.innerHTML = '<i class="bx bx-pause"></i>';
                } else {
                    featuredVideo.pause();
                    playBtn.innerHTML = '<i class="bx bx-play"></i>';
                }
            });
            
            featuredVideo.addEventListener('ended', () => {
                playBtn.innerHTML = '<i class="bx bx-play"></i>';
            });
        }
        
        // Setup project video handlers
        this.setupProjectVideoHandlers();
    }
    
    // Automatic video play when in viewport
    setupAutoPlayVideos() {
        // Ensure all videos are muted for autoplay (browser requirement)
        const allVideos = document.querySelectorAll('video');
        allVideos.forEach(video => {
            if (!video.hasAttribute('autoplay')) {
                video.muted = true;
                video.setAttribute('playsinline', '');
            }
        });
        
        // Intersection Observer for automatic play
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const video = entry.target;
                
                if (entry.isIntersecting) {
                    // Video is in viewport, play it immediately
                    if (video.paused) {
                        // Ensure video is ready
                        if (video.readyState >= 2) {
                            video.play().catch(error => {
                                console.log('Autoplay prevented for:', video, error);
                            });
                        } else {
                            // Wait for video to load
                            video.addEventListener('loadeddata', () => {
                                video.play().catch(error => {
                                    console.log('Autoplay prevented for:', video, error);
                                });
                            }, { once: true });
                        }
                    }
                }
            });
        }, {
            threshold: 0.1, // Play when 10% of video is visible (more aggressive)
            rootMargin: '50px' // Start loading 50px before entering viewport
        });
        
        // Observe project videos for autoplay
        const projectVideos = document.querySelectorAll('.project-video');
        projectVideos.forEach(video => {
            video.muted = true;
            video.setAttribute('playsinline', '');
            video.setAttribute('loop', '');
            video.setAttribute('preload', 'auto');
            // Try to play immediately if already in viewport
            videoObserver.observe(video);
            // Also try to play on load
            video.addEventListener('loadedmetadata', () => {
                if (video.getBoundingClientRect().top < window.innerHeight) {
                    video.play().catch(e => console.log('Early play failed:', e));
                }
            });
        });
        
        // Observe about video for autoplay
        const aboutVideo = document.querySelector('.about-video video');
        if (aboutVideo) {
            aboutVideo.muted = true;
            aboutVideo.setAttribute('playsinline', '');
            videoObserver.observe(aboutVideo);
        }
        
        // Observe contact video for autoplay
        const contactVideo = document.getElementById('featuredVideo');
        if (contactVideo) {
            contactVideo.muted = true;
            contactVideo.setAttribute('playsinline', '');
            // Don't autoplay contact video, let user control it
        }
    }
    
    setupProjectVideoHandlers() {
        const projectVideos = document.querySelectorAll('.project-video');
        const playButtons = document.querySelectorAll('.play-project-btn');
        
        playButtons.forEach((button, index) => {
            const video = projectVideos[index];
            if (video && button) {
                button.addEventListener('click', (e) => {
                    e.stopPropagation();
                    
                    if (video.paused) {
                        projectVideos.forEach(v => {
                            if (v !== video && !v.paused) {
                                v.pause();
                                const otherButton = v.parentElement.querySelector('.play-project-btn');
                                if (otherButton) {
                                    otherButton.innerHTML = '<i class="bx bx-play"></i>';
                                }
                            }
                        });
                        video.play().catch(error => {
                            console.log('Video play failed:', error);
                        });
                        button.innerHTML = '<i class="bx bx-pause"></i>';
                    } else {
                        video.pause();
                        button.innerHTML = '<i class="bx bx-play"></i>';
                    }
                });
                
                video.addEventListener('ended', () => {
                    button.innerHTML = '<i class="bx bx-play"></i>';
                });
                
                video.addEventListener('pause', () => {
                    button.innerHTML = '<i class="bx bx-play"></i>';
                });
                
                video.addEventListener('play', () => {
                    button.innerHTML = '<i class="bx bx-pause"></i>';
                });
            }
        });
        
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            const video = projectVideos[index];
            const overlay = card.querySelector('.project-overlay');
            
            if (video && overlay) {
                // Show overlay on hover (desktop) or touch (mobile)
                card.addEventListener('mouseenter', () => {
                    overlay.style.opacity = '1';
                });
                
                card.addEventListener('mouseleave', () => {
                    overlay.style.opacity = '0';
                });
                
                // For mobile, show overlay on touch
                card.addEventListener('touchstart', () => {
                    overlay.style.opacity = '1';
                });
            }
        });
    }
    
}
// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const target = document.getElementById(targetId);
                if (target) {
                    const offset = 80;
                    const targetPosition = target.offsetTop - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    const hamburger = document.querySelector('.hamburger');
                    const navMenu = document.querySelector('.nav-menu');
                    if (hamburger && navMenu) {
                        hamburger.classList.remove('active');
                        navMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                }
            }
        });
    });
});

// Initialize portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Initialize AOS (Animate On Scroll)
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false,
            offset: 100,
            delay: 0
        });
        
        new Portfolio();
        
        // Additional attempt to play videos that are already in viewport
        setTimeout(() => {
            const projectVideos = document.querySelectorAll('.project-video');
            projectVideos.forEach(video => {
                const rect = video.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                if (isVisible && video.paused) {
                    video.muted = true;
                    video.play().catch(e => console.log('Initial play attempt failed:', e));
                }
            });
        }, 500);
    } catch (error) {
        console.error('Error initializing portfolio:', error);
    }
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});
