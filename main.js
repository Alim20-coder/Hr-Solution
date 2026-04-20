document.addEventListener('DOMContentLoaded', () => {
    const nav = document.getElementById('mainNav');
    const title = document.getElementById('heroTitle');

    // أنيميشن العنوان عند التحميل
    if (title) {
        title.style.opacity = '0';
        title.style.transform = 'translateY(20px)';
        title.style.transition = 'all 1s ease-out';
        setTimeout(() => {
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 300);
    }

    // سكريبت السكرول الموحد
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            // الحالة وأنت نازل (Sticky)
            nav.style.transform = 'scale(0.96)';
            nav.style.backgroundColor = '#000000'; 
            nav.style.marginTop = '0.5rem'; // مسافة بسيطة من فوق عشان يفضل طاير
            nav.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        } else {
            // الحالة وأنت فوق خالص
            nav.style.transform = 'scale(1)';
            nav.style.backgroundColor = 'transparent';
            nav.style.marginTop = '1.5rem';
        }
        
        // إجبار الناف يفضل دايرة مهما حصل
        nav.classList.add('rounded-pill');
    });

    // أنيميشن اللينكات
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transition = '0.3s';
            link.style.transform = 'scale(1.1)';
            link.style.color = '#3fa5a0'; // لون الناف بار بتاعك
        });
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'scale(1)';
            link.style.color = '#fff';
        });
    });
});
/////////////////////////////////////////////////////////////////////

document.addEventListener('DOMContentLoaded', () => {
    const aboutSection = document.querySelector('#about-us');
    const paragraphs = document.querySelectorAll('.about-text p');
    const image = document.querySelector('.tilt-image');

    // تأثير الظهور التدريجي للنص (Paragraph by Paragraph)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                paragraphs.forEach((p, index) => {
                    setTimeout(() => {
                        p.style.opacity = '1';
                        p.style.transform = 'translateY(0)';
                    }, index * 300); // تأخير بسيط بين كل فقرة والتانية
                });
                image.style.opacity = '1';
                image.style.transform = 'scale(1)';
            }
        });
    }, { threshold: 0.3 });

    // ضبط الحالة المبدئية قبل الأنميشن
    paragraphs.forEach(p => {
        p.style.opacity = '0';
        p.style.transform = 'translateY(20px)';
        p.style.transition = 'all 0.6s ease-out';
    });
    
    image.style.opacity = '0';
    image.style.transform = 'scale(0.9)';
    image.style.transition = 'all 1s ease-out';

    observer.observe(aboutSection);

    // تأثير الـ Tilt اللي عملناه قبل كدا شغال برضه هنا
    image.addEventListener('mousemove', (e) => {
        const { offsetWidth: width, offsetHeight: height } = image;
        const { offsetX: x, offsetY: y } = e;
        const xRotation = ((y - height / 2) / height) * 10;
        const yRotation = ((x - width / 2) / width) * -10;
        image.style.transform = `perspective(1000px) rotateX(${xRotation}deg) rotateY(${yRotation}deg) scale(1.03)`;
    });

    image.addEventListener('mouseleave', () => {
        image.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    });
});

// About Logic /////////////////////////////////////////////
// About Logic /////////////////////////////////////////////


document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.reveal-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, index * 150); // يظهروا ورا بعض بفرق بسيط
                });
            }
        });
    }, { threshold: 0.5 });

    items.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.6s ease-out';
    });

    observer.observe(items[0].parentElement);
});
// Values Logic /////////////////////////////////////////////

////////////////////////////////////////////////////////////////////
window.addEventListener('scroll', () => {
    const missionSection = document.querySelector('#our-mission');
    const missionBg = document.querySelector('.mission-bg');
    const content = document.querySelector('.reveal-content');
    
    const sectionTop = missionSection.offsetTop;
    const scrollPos = window.scrollY;
    const sectionHeight = missionSection.offsetHeight;

    if (scrollPos >= sectionTop - 100) {
        let opacityValue = 1 - (scrollPos - sectionTop) / sectionHeight;
        
        if (opacityValue < 0.2) {
            missionBg.style.opacity = '0';
            missionBg.style.transition = '0.3s';
        } else {
            missionBg.style.opacity = '1';
            content.style.transform = `translateY(${(scrollPos - sectionTop) * 0.4}px)`;
        }
    }
});
// Meddage Logic //////////////////////////////////////////////////
document.addEventListener('DOMContentLoaded', () => {
    const boxes = document.querySelectorAll('.service-box');
    
    // أنيميشن عند الدخول
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    boxes.forEach(box => {
        box.style.opacity = '0';
        box.style.transform = 'translateY(30px)';
        box.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
        observer.observe(box);
    });

    // حركة تفاعلية بسيطة: الصندوق اللي بتلمسه بيكبر شعرة
    boxes.forEach(box => {
        box.addEventListener('mouseenter', () => {
            box.style.transform = 'scale(1.02)';
        });
        box.addEventListener('mouseleave', () => {
            box.style.transform = 'scale(1)';
        });
    });
});
// Services END ///////////////////////////////////////

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.feature-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.parentElement.style.opacity = '1';
                    entry.target.parentElement.style.transform = 'scale(1)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        const parent = card.parentElement;
        parent.style.opacity = '0';
        parent.style.transform = 'scale(0.8)';
        parent.style.transition = 'all 0.5s ease-out';
        observer.observe(card);
    });
});
/////////////////////////////////////////////////////////////
document.addEventListener('DOMContentLoaded', () => {
    const partnerItems = document.querySelectorAll('.partner-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });

    partnerItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.6s ease-out';
        observer.observe(item);
    });
});

