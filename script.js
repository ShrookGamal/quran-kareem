document.addEventListener('DOMContentLoaded', () => {
    const splash = document.getElementById('splash-screen');
    if (splash) {
        setTimeout(() => {
            splash.style.opacity = '0';
            setTimeout(() => splash.style.display = 'none', 800);
        }, 3000);
    }

    const burger = document.getElementById('burger');
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('overlay');
    const sideLinks = document.querySelectorAll('.side-links a');

    const toggleMenu = () => {
        sideMenu.classList.toggle('open');
        overlay.classList.toggle('visible');
        document.body.style.overflow = sideMenu.classList.contains('open') ? 'hidden' : 'initial';
    };

    if (burger) burger.addEventListener('click', toggleMenu);
    if (overlay) overlay.addEventListener('click', toggleMenu);

    sideLinks.forEach((link, index) => {
        link.style.transitionDelay = `${(index + 1) * 0.1}s`;
        link.addEventListener('click', toggleMenu);
    });

    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').includes(current)) {
                item.classList.add('active');
            }
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    const statsSection = document.querySelector('.features-stats-section');
    if (statsSection) {
        const observerOptions = { threshold: 0.5 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fills = entry.target.querySelectorAll('.progress-fill');
                    const percents = entry.target.querySelectorAll('.stat-percent');
                    
                    fills.forEach(fill => fill.style.width = '100%');

                    percents.forEach(percent => {
                        const target = +percent.getAttribute('data-target');
                        let count = 0;
                        const updateCount = () => {
                            const increment = target / 50;
                            if (count < target) {
                                count += increment;
                                percent.innerText = Math.ceil(count) + '%';
                                setTimeout(updateCount, 20);
                            } else {
                                percent.innerText = target + '%';
                            }
                        };
                        updateCount();
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        observer.observe(statsSection);
    }
});

function openPost(id) {
    window.location.href = `details.html?id=${id}`;
}

let selectedTrack = '';

function openRegModal(track) {
    selectedTrack = track;
    const modal = document.getElementById('regModal');
    if (modal) modal.classList.add('active');
}

function closeRegModal() {
    const modal = document.getElementById('regModal');
    if (modal) {
        modal.classList.remove('active');
        document.getElementById('userPhone').value = '';
        document.getElementById('error-msg').style.display = 'none';
    }
}

function sendToWhatsapp() {
    const phoneInput = document.getElementById('userPhone').value;
    const errorMsg = document.getElementById('error-msg');
    const egPhoneRegex = /^01[0125][0-9]{8}$/;

    if (!egPhoneRegex.test(phoneInput)) {
        errorMsg.style.display = 'block';
        return;
    }

    errorMsg.style.display = 'none';
    const academyPhone = '201010714983';
    const message = `السلام عليكم ورحمة الله وبركاته، أرغب في التسجيل في أكاديمية أقرأ وتدبر.\nالمسار المختار: مسار ${selectedTrack}\nرقم التواصل: ${phoneInput}`;
    const whatsappUrl = `https://wa.me/${academyPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    closeRegModal();
}

window.addEventListener('click', (event) => {
    const modal = document.getElementById('regModal');
    if (event.target == modal) {
        closeRegModal();
    }
});