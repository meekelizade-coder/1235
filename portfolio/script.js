document.addEventListener('DOMContentLoaded', () => {

    // Çeviri verileri
    const translations = {
        'tr': {
  'projects': 'Projeler',
  'about': 'Hakkımda',
  'contact': 'İletişim',
  'hero-title': 'Merhaba, ben Mirida <br> Web Geliştirici',
  'hero-description': 'Modern, duyarlı ve kullanıcı dostu web siteleri geliştiriyorum. Hadi birlikte harika bir şey ortaya çıkaralım.',
  'hero-btn': 'Çalışmalarımı Gör',
  'projects-title': 'Öne Çıkan Projeler',
  'project1-name': 'E-ticaret Platformu',
  'project1-details': 'Full-Stack Geliştirme',
  'project2-name': 'Kurumsal Web Sitesi',
  'project2-details': 'UI/UX ve Frontend',
  'project3-name': 'Blog Platformu',
  'project3-details': 'Mobil Uyumlu Tasarım',
  'project4-name': 'Portfolyo Sitesi',
  'project4-details': 'Kişisel Marka',
  'about-title': 'Hakkımda',
  'review1-text': '"Mirida ile çalışmak profesyonel ve sorunsuz geçti. Temiz kod, açık iletişim ve zamanında teslim."',
  'review2-text': '"Tasarımda zevki ve detaylara dikkati harika. Sonuç hem şık hem de işlevseldi."',
  'contact-title': 'İletişime Geç',
  'contact-name': 'Adınız',
  'contact-email': 'E-posta Adresiniz',
  'contact-message': 'Mesajınız',
  'contact-btn': 'Gönder',
  'footer-text': '© 2025 Mirida. Tüm hakları saklıdır.'
},

        'en': {
  'projects': 'Projects',
  'about': 'About',
  'contact': 'Contact',
  'hero-title': 'Hi, I\'m Mirida <br> a Web Developer',
  'hero-description': 'I craft modern, responsive, and user-friendly websites. Let’s turn your ideas into reality.',
  'hero-btn': 'See My Work',
  'projects-title': 'Featured Projects',
  'project1-name': 'E-commerce Platform',
  'project1-details': 'Full-Stack Development',
  'project2-name': 'Corporate Website',
  'project2-details': 'UI/UX & Frontend',
  'project3-name': 'Blog Platform',
  'project3-details': 'Mobile-Friendly Design',
  'project4-name': 'Portfolio Website',
  'project4-details': 'Personal Branding',
  'about-title': 'About Me',
  'review1-text': '"Working with Mirida was a smooth and professional experience. Clean code, clear communication, and on-time delivery — highly recommended."',
  'review2-text': '"She has a great eye for design and detail. The results were elegant and functional. I’d gladly collaborate again."',
  'contact-title': 'Contact Me',
  'contact-name': 'Your Name',
  'contact-email': 'Your Email',
  'contact-message': 'Your Message',
  'contact-btn': 'Send Message',
  'footer-text': '© 2025 Mirida. All rights reserved.'
},

        'ru': {
  'projects': 'Проекты',
  'about': 'Обо мне',
  'contact': 'Контакты',
  'hero-title': 'Привет, я Мирида <br> Веб-разработчик',
  'hero-description': 'Создаю современные, адаптивные и удобные сайты. Давайте вместе воплотим ваши идеи.',
  'hero-btn': 'Мои работы',
  'projects-title': 'Избранные проекты',
  'project1-name': 'E-commerce платформа',
  'project1-details': 'Full-Stack разработка',
  'project2-name': 'Корпоративный сайт',
  'project2-details': 'UI/UX и Frontend',
  'project3-name': 'Блог-платформа',
  'project3-details': 'Адаптивный дизайн',
  'project4-name': 'Портфолио',
  'project4-details': 'Личный бренд',
  'about-title': 'Обо мне',
  'review1-text': '"Сотрудничество с Миридой прошло профессионально и легко. Чистый код, понятная коммуникация и своевременный результат."',
  'review2-text': '"У неё отличный вкус и внимание к деталям. Дизайн получился элегантным и функциональным. С удовольствием поработаем снова."',
  'contact-title': 'Связаться',
  'contact-name': 'Ваше имя',
  'contact-email': 'Ваш email',
  'contact-message': 'Ваше сообщение',
  'contact-btn': 'Отправить',
  'footer-text': '© 2025 Mirida. Все права защищены.'
},

        'az': {
  'projects': 'Layihələr',
  'about': 'Haqqımda',
  'contact': 'Əlaqə',
  'hero-title': 'Salam, mən Mirida <br> Veb Developer',
  'hero-description': 'Müasir, responsiv və istifadəsi rahat saytlar hazırlayıram. Gəlin, fikirlərinizi birlikdə gerçəyə çevirək.',
  'hero-btn': 'İşlərimə bax',
  'projects-title': 'Seçilmiş layihələr',
  'project1-name': 'E-commerce platforması',
  'project1-details': 'Full-Stack inkişaf',
  'project2-name': 'Korporativ sayt',
  'project2-details': 'UI/UX və Frontend',
  'project3-name': 'Bloq platforması',
  'project3-details': 'Mobil uyğun dizayn',
  'project4-name': 'Portfolio vebsaytı',
  'project4-details': 'Şəxsi brendinq',
  'about-title': 'Haqqımda',
  'review1-text': '"Mirida ilə işləmək çox rahat idi: təmiz kod, aydın ünsiyyət və vaxtında təhvil. Çox tövsiyə edirəm."',
  'review2-text': '"Onun zövqü və detallara diqqəti əladır. Nəticə həm şık, həm də funksional oldu."',
  'contact-title': 'Əlaqə saxla',
  'contact-name': 'Adınız',
  'contact-email': 'Email ünvanınız',
  'contact-message': 'Mesajınız',
  'contact-btn': 'Göndər',
  'footer-text': '© 2025 Mirida. Bütün hüquqlar qorunur.'
},

    };

    const langBtns = document.querySelectorAll('.lang-btn');
    const elementsToTranslate = {
        'hero-title': 'innerHTML',
        'hero-description': 'innerHTML',
        'hero-btn': 'innerHTML',
        'projects-title': 'innerHTML',
        'project1-name': 'innerHTML',
        'project1-details': 'innerHTML',
        'project2-name': 'innerHTML',
        'project2-details': 'innerHTML',
        'project3-name': 'innerHTML',
        'project3-details': 'innerHTML',
        'project4-name': 'innerHTML',
        'project4-details': 'innerHTML',
        'about-title': 'innerHTML',
        'review1-text': 'innerHTML',
        'review2-text': 'innerHTML',
        'contact-title': 'innerHTML',
        'contact-name': 'placeholder',
        'contact-email': 'placeholder',
        'contact-message': 'placeholder',
        'contact-btn': 'innerHTML',
        'footer-text': 'innerHTML'
    };
    
    // Navigasyon linkleri için
    const navLinks = document.querySelectorAll('.nav-links a');
    
    function setLanguage(lang) {
        // Tüm butonlardan 'active' sınıfını kaldır
        langBtns.forEach(btn => btn.classList.remove('active'));
        // Seçilen butona 'active' sınıfını ekle
        document.querySelector(`[data-lang="${lang}"]`).classList.add('active');

        // Sayfa içeriğini çevir
        for (const id in elementsToTranslate) {
            const element = document.getElementById(id);
            const property = elementsToTranslate[id];
            if (element && translations[lang][id]) {
                if (property === 'placeholder') {
                    element.setAttribute('placeholder', translations[lang][id]);
                } else {
                    element.innerHTML = translations[lang][id];
                }
            }
        }

        // Navigasyon linklerini çevir
        navLinks.forEach(link => {
            const linkKey = link.getAttribute('data-lang');
            if (translations[lang][linkKey]) {
                link.textContent = translations[lang][linkKey];
            }
        });
    }

    // Butonlara tıklama olay dinleyicisi ekle
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // Sayfa yüklendiğinde varsayılan dili ayarla
    setLanguage('tr'); 
});
// Mevcut script.js dosyanıza ekleyin
// Hero başlığı için typing effect
const typed = new Typed('#hero-title', {
    strings: ['Hello, I’m Mirida.', 'A Web Developer.', 'A UI/UX Designer.'],
    typeSpeed: 50,
    backSpeed: 25,
    loop: true,
    showCursor: true,
});
