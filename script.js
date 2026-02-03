document.addEventListener('DOMContentLoaded', () => {

    // 1. Initialize AOS (Animations)
    // تهيئة مكتبة الرسوم المتحركة
    AOS.init({ duration: 800, once: true, offset: 50 });

    // 2. Mobile Menu Logic (UPDATED)
    // منطق قائمة الهاتف المحمول (محدث)
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links a'); // Select all links

    if (mobileToggle && navLinksContainer) {
        // Toggle Menu on Hamburger Click
        mobileToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');

            // Optional: Animate the hamburger icon (if you add CSS for it later)
            mobileToggle.classList.toggle('is-active');
        });

        // Close Menu When a Link is Clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('active');
                mobileToggle.classList.remove('is-active');
            });
        });

        // Close Menu When Clicking Outside
        document.addEventListener('click', (e) => {
            if (!navLinksContainer.contains(e.target) && !mobileToggle.contains(e.target)) {
                navLinksContainer.classList.remove('active');
                mobileToggle.classList.remove('is-active');
            }
        });
    }

    // 3. Robust Translation Logic
    // منطق الترجمة الشامل
    const langBtn = document.getElementById('lang-toggle');
    // Guard clause in case button doesn't exist on some pages
    const langSpan = langBtn ? langBtn.querySelector('span') : null;
    const html = document.documentElement;

    // Full Dictionary
    // قاموس الترجمة الكامل
    const translations = {
        en: {
            btn_txt: "العربية",
            // ADDED PARTNERS HERE
            nav_home: "Home", nav_about: "About", nav_services: "Services", nav_partners: "Partners", nav_team: "Team", nav_contact: "Contact", nav_our_story: "Our Story", nav_legal: "Legal",

            // Updated Hero Content
            hero_sub: "Consulting and Technical Support",
            hero_line1: "Empowering Your",
            hero_line2: "Business Through",
            hero_line3: "Technology Solutions",
            hero_desc: "Headquartered in Dammam with a branch in Riyadh, we deliver software development, outsourcing, and IT support to the Kingdom.",
            btn_start: "Get Started",

            // Partners Section
            partners_title: "Our Partners",

            // About Section
            who_we_are: "Who We Are",
            about_line1: "Rooted in the Kingdom,",
            about_line2: "Engineered for Excellence.",
            about_desc1: "<strong>Smart Inbox Technology (SIT)</strong> – CR #2050191028.",
            about_desc2: "Established in 2024, SIT began as a premier IT solutions provider supporting recruitment agencies and has expanded globally to deliver innovative, scalable systems.",
            btn_discover: "Discover More",

            // Services Section (Updated Titles & Descs)
            services_sub: "What We Offer",
            services_head: "Comprehensive IT <br><span class='text-gradient'>Solutions</span>",

            serv_1_title: "Web Design & Software Development",
            serv_1_desc: "Responsive web design and custom software solutions tailored for companies.",

            serv_2_title: "Network Infrastructure",
            serv_2_desc: "Secure network setup, maintenance, and IT infrastructure implementation.",

            serv_3_title: "IT Technical Support",
            serv_3_desc: "24/7 Professional support for hardware, software, and connectivity issues.",

            serv_4_title: "CCTV Maintenance",
            serv_4_desc: "Security camera installation and maintenance services.",

            serv_5_title: "Mobile App Development",
            serv_5_desc: "Native and Hybrid mobile applications for iOS and Android tailored to your business.",

            serv_6_title: "Outsource Support & 3rd Party",
            serv_6_desc: "We provide skilled manpower and technical outsourcing to reduce your operational costs.",

            free_email: "Avail our free company e-mail for this service.",

            our_ecosystem: "Our Ecosystem",

            // Team Section
            team_sub: "Our Team", team_head: "Meet Our <span class='text-secondary'>Experts</span>",
            team_desc: "Based in Riyadh and Dammam, Kingdom of Saudi Arabia, our team of professionals brings together years of experience in IT solutions, web development, and technical support to deliver excellence in every project.",

            role_ceo: "CEO / Founder", role_pm: "Project Manager", role_fe: "Frontend / WordPress Specialist",
            role_trans: "Frontend / Arabic Translator", role_be: "Backend / Laravel Specialist", role_sup: "Technical Support",

            // Legal Section
            legal_title: "Individual Establishment Registration", reg_no: "Registration No.", issue_date: "Issue Date:",
            verify_text: "Verify authenticity via Ministry of Commerce portal",

            // Footer (Updated Locations)
            footer_desc: "Since 2024, providing cutting-edge IT solutions across Saudi Arabia.",
            address_1: "<strong>Head Office:</strong> 5330 Najd Street, Almazrouyiah, Dammam 32414",
            address_2: "<strong>Branch:</strong> Building 7, Business Gate, Riyadh City, Saudi Arabia",
            footer_links: "Quick Links", footer_msg: "Send us a Message", btn_submit: "Submit", rights: "All Rights Reserved.",

            // About Us Page
            about_title: "About Smart Inbox Technology",
            about_desc: "Delivering innovative IT solutions and empowering businesses globally.",
            about_services_title: "Smart Inbox Technology I.T. Company Services (SIT)",
            about_services_desc: "Based in Dammam and Riyadh, Kingdom of Saudi Arabia, Smart Inbox Technology I.T. Company Services (SIT) delivers smart, reliable, and future-ready technology solutions to help businesses operate efficiently and securely.",
            our_story_title: "Our Story",
            our_story_desc: "Established in 2024 (CR No. 2050191028), SIT has grown into a trusted technology partner for companies of all sizes, both locally and internationally. We focus on building secure, scalable, and efficient solutions tailored to modern business needs.",
            web_erp_mobile_title: "Web, ERP & Mobile Solutions",
            web_dev_title: "Web Design & Development:",
            web_dev_desc: "Creative, responsive, and scalable websites.",
            erp_sys_title: "Company & ERP Systems:",
            erp_sys_desc: "Custom enterprise systems that streamline operations.",
            mobile_app_title: "Mobile App Development:",
            mobile_app_desc: "iOS and Android apps to enhance engagement.",
            it_infra_title: "IT Infrastructure & Support",
            it_infra_li1: "IT Infrastructure & Network Solutions",
            it_infra_li2: "System Integration & Data Centers",
            it_infra_li3: "Technical Support & IT Consultation",
            it_infra_desc: "Our reliable support services reduce downtime and ensure your systems run smoothly at all times.",
            security_title: "Security, Low Current & Smart Systems",
            security_li1: "CCTV & Security Systems",
            security_li2: "Access Control & Structured Cabling",
            security_li3: "Intercom & PA Systems",
            security_li4: "BMS Software Development & Maintenance",
            security_li5: "Fire Alarm & Electrical Installation",
            why_choose_title: "Why Choose SIT?",
            why_1_title: "One-Stop Technology Partner",
            why_1_desc: "All your IT, digital, and low-current solutions under one trusted provider.",
            why_2_title: "Cost-Effective & Scalable",
            why_2_desc: "Solutions designed to grow with your business while staying budget-friendly.",
            why_3_title: "Experienced Technical Team",
            why_3_desc: "Skilled professionals delivering reliable and innovative solutions.",
            why_4_title: "Reliable Long-Term Support",
            why_4_desc: "Continuous maintenance and support to ensure smooth operations.",
            why_5_title: "Safety & Innovation Focused",
            why_5_desc: "Security-driven solutions built with modern and safe technologies.",
            why_6_title: "Future-Ready Solutions",
            why_6_desc: "Technology designed to adapt to tomorrow’s business challenges.",
            slogan_desc: "At Smart Inbox Technology, we don’t just provide services—we build long-term partnerships. Our goal is to simplify technology, enhance security, and support sustainable business growth.",
            mission_title: "Our Mission",
            mission_desc: "To provide your company with affordable, high-quality IT products and services with efficient, professional customer service and support that will help your business grow and succeed. We pride ourselves on our commitment to providing outstanding customer satisfaction and ensuring our clients get exactly what they need when they need it.",
            vision_title: "Our Vision",
            vision_desc: "We strive to fill the need for efficient and innovative technologies with cutting-edge solutions that will make your life easier. To revolutionize the way technology works by creating a simple and intuitive user experience, no matter the age or level of technical ability, through our products.",
            about_lead: "Since 2024, we’ve been providing cutting-edge IT solutions to businesses across Saudi Arabia and beyond. With our CR # 2050191028, we continue to grow and innovate in the fields of web development, network support, and IT infrastructure.",
            name: "Name",
            name_label: "Name",
            email: "Email Address",
            email_label: "Email Address",
            message: "Your Message",
            message_label: "Your Message"
        },
        ar: {
            btn_txt: "English",
            // ADDED PARTNERS HERE
            nav_home: "الرئيسية", nav_about: "من نحن", nav_services: "الخدمات", nav_partners: "شركاؤنا", nav_team: "الفريق", nav_contact: "اتصل بنا", nav_our_story: "قصتنا",
            nav_legal: "الوثائق القانونية",
            // Updated Hero Content (Arabic)
            hero_sub: "استشارات ودعم فني",
            hero_line1: "تمكين",
            hero_line2: "أعمالك من خلال",
            hero_line3: "الحلول التقنية",
            hero_desc: "مقرنا الرئيسي في الدمام وفرعنا في الرياض، نقدم تطوير البرمجيات، الدعم الخارجي، وحلول تقنية المعلومات للمملكة.",
            btn_start: "ابدأ الآن",

            // Partners Section (Arabic)
            partners_title: "شركاؤنا",

            // About Section (Arabic)
            who_we_are: "من نحن",
            about_line1: "متجذرون في المملكة،",
            about_line2: "مصممون للتميز.",
            about_desc1: "<strong>سمارت إنبوكس (SIT)</strong> – س.ت #2050191028.",
            about_desc2: "تأسست في 2024، بدأت SIT كمزود حلول تقنية رائد لدعم مكاتب الاستقدام وتوسعت عالميًا لتقديم أنظمة مبتكرة وقابلة للتوسع.",
            btn_discover: "اكتشف المزيد",

            // Services Section (Arabic Updated)
            services_sub: "ماذا نقدم",
            services_head: "حلول تقنية <br><span class='text-gradient'>شاملة</span>",
            serv_1_title: "تصميم المواقع وتطوير البرمجيات",
            serv_1_desc: "تصميم ويب متجاوب وحلول برمجية مخصصة للشركات.",

            serv_2_title: "البنية التحتية للشبكات",
            serv_2_desc: "إعداد شبكات آمنة، صيانة، وتنفيذ البنية التحتية لتقنية المعلومات.",

            serv_3_title: "الدعم الفني التقني",
            serv_3_desc: "دعم احترافي على مدار 24/7 لمشاكل الأجهزة والبرمجيات والاتصال.",

            serv_4_title: "صيانة كاميرات المراقبة",
            serv_4_desc: "خدمات تركيب وصيانة كاميرات المراقبة الأمنية.",

            serv_5_title: "تطوير تطبيقات الجوال",
            serv_5_desc: "تطبيقات أصلية وهجينة لنظامي iOS و Android مصممة خصيصاً لعملك.",

            serv_6_title: "الدعم الخارجي والطرف الثالث",
            serv_6_desc: "نوفر قوى عاملة ماهرة ودعم تقني خارجي لتقليل تكاليف التشغيل الخاصة بك.",

            free_email: "بريد إلكتروني مجاني للشركة",

            our_ecosystem: "نظامنا البيئي",

            // Team Section (Arabic)
            team_sub: "فريقنا", team_head: "تعرف على <span class='text-secondary'>خبرائنا</span>",
            team_desc: "مقرنا في الرياض والدمام، المملكة العربية السعودية. يجمع فريقنا المحترف سنوات من الخبرة في حلول تقنية المعلومات، وتطوير الويب، والدعم الفني لتقديم التميز في كل مشروع.",

            role_ceo: "الرئيس التنفيذي / المؤسس", role_pm: "مدير المشروع", role_fe: "مطور واجهات / متخصص ووردبريس",
            role_trans: "مطور واجهات / مترجم عربي", role_be: "مطور خلفيات / متخصص لارافل", role_sup: "الدعم الفني",

            // Legal Section (Arabic)
            legal_title: "تسجيل مؤسسة فردية", reg_no: "رقم السجل التجاري", issue_date: "تاريخ الإصدار:",
            verify_text: "تحقق من الوثيقة عبر بوابة وزارة التجارة",

            // Footer (Arabic Updated Locations)
            footer_desc: "منذ 2024، نقدم حلول تقنية متطورة في جميع أنحاء المملكة العربية السعودية.",
            address_1: "<strong>المقر الرئيسي:</strong> 5330 شارع نجد، المزروعية، الدمام 32414",
            address_2: "<strong>الفرع:</strong> المبنى 7، بوابة الأعمال، مدينة الرياض، المملكة العربية السعودية",
            footer_links: "روابط سريعة", footer_msg: "أرسل لنا رسالة", btn_submit: "إرسال", rights: "جميع الحقوق محفوظة.",

            // About Us Page (Arabic)
            about_title: "عن سمارت إنبوكس للتقنية",
            about_desc: "نقدم حلول تقنية مبتكرة وتمكين الأعمال على مستوى العالم.",
            about_services_title: "خدمات شركة سمارت إنبوكس للتقنية (SIT)",
            about_services_desc: "مقرنا في الدمام والرياض، المملكة العربية السعودية، تقدم شركة سمارت إنبوكس للتقنية (SIT) حلول تقنية ذكية وموثوقة ومعدة للمستقبل لمساعدة الشركات على العمل بكفاءة وأمان.",
            our_story_title: "قصتنا",
            our_story_desc: "تأسست في 2024 (س.ت #2050191028)، ونمت شركة سمارت إنبوكس لتصبح شريكًا موثوقًا في التقنية للشركات بجميع أحجامها، محليًا ودوليًا. نركز على بناء حلول آمنة وقابلة للتوسع وفعالة مصممة لتلبية احتياجات الأعمال الحديثة.",
            web_erp_mobile_title: "حلول الويب، ERP والتطبيقات المحمولة",
            web_dev_title: "تصميم وتطوير المواقع:",
            web_dev_desc: "مواقع ويب مبتكرة، متجاوبة وقابلة للتوسع.",
            erp_sys_title: "أنظمة الشركة وERP:",
            erp_sys_desc: "أنظمة مؤسسية مخصصة لتبسيط العمليات.",
            mobile_app_title: "تطوير تطبيقات الجوال:",
            mobile_app_desc: "تطبيقات iOS وAndroid لتعزيز التفاعل.",
            it_infra_title: "البنية التحتية والدعم الفني",
            it_infra_li1: "حلول البنية التحتية والشبكات",
            it_infra_li2: "تكامل الأنظمة ومراكز البيانات",
            it_infra_li3: "الدعم الفني واستشارات تقنية المعلومات",
            it_infra_desc: "تقلل خدمات الدعم الموثوقة الخاصة بنا من وقت التوقف وتضمن تشغيل أنظمتك بسلاسة في جميع الأوقات.",
            security_title: "الأمن، التيار الضعيف والأنظمة الذكية",
            security_li1: "أنظمة المراقبة CCTV والأمنية",
            security_li2: "نظام التحكم في الوصول والكابلات الهيكلية",
            security_li3: "أنظمة الإنتركم والصوتيات PA",
            security_li4: "تطوير وصيانة برمجيات BMS",
            security_li5: "إنذار الحريق والتركيب الكهربائي",
            why_choose_title: "لماذا تختار SIT؟",
            why_1_title: "شريك تكنولوجيا متكامل",
            why_1_desc: "جميع حلول تكنولوجيا المعلومات، الرقمية والمنخفضة الجهد تحت مزود موثوق واحد.",
            why_2_title: "فعّال من حيث التكلفة وقابل للتوسع",
            why_2_desc: "حلول مصممة للنمو مع عملك مع البقاء ضمن الميزانية.",
            why_3_title: "فريق تقني ذو خبرة",
            why_3_desc: "محترفون ماهرون يقدمون حلولاً موثوقة ومبتكرة.",
            why_4_title: "دعم طويل الأمد موثوق",
            why_4_desc: "الصيانة والدعم المستمر لضمان سير العمليات بسلاسة.",
            why_5_title: "تركيز على الأمان والابتكار",
            why_5_desc: "حلول تعتمد على الأمان مبنية بأحدث التقنيات الآمنة.",
            why_6_title: "حلول جاهزة للمستقبل",
            why_6_desc: "تقنية مصممة للتكيف مع تحديات الأعمال المستقبلية.",
            slogan_desc: "في سمارت إنبوكس للتقنية، نحن لا نقدم الخدمات فقط، بل نبني شراكات طويلة الأمد. هدفنا هو تبسيط التقنية، تعزيز الأمان، ودعم نمو الأعمال المستدام.",
            mission_title: "مهمتنا",
            mission_desc: "توفير منتجات وخدمات تقنية عالية الجودة وبأسعار معقولة مع دعم احترافي يساعد أعمالك على النمو. نفخر برضا عملائنا المتميز ونتأكد من حصول عملائنا على ما يحتاجونه بالضبط عند الحاجة.",
            vision_title: "رؤيتنا",
            vision_desc: "نسعى لتلبية الحاجة إلى تقنيات فعّالة ومبتكرة من خلال حلول متطورة تجعل حياتك أسهل. لإحداث ثورة في طريقة عمل التكنولوجيا عن طريق خلق تجربة مستخدم بسيطة وبديهية، بغض النظر عن العمر أو مستوى المهارة التقنية، من خلال منتجاتنا.",
            about_lead: "منذ عام 2024، نقدم حلول تقنية متطورة للشركات في جميع أنحاء المملكة العربية السعودية وخارجها. برقم السجل التجاري #2050191028، نواصل النمو والابتكار في مجالات تطوير الويب، ودعم الشبكات، وبنية تقنية المعلومات.",
            name: "الاسم",
            name_label: "الاسم",
            email: "البريد الإلكتروني",
            email_label: "البريد الإلكتروني",
            message: "رسالتك",
            message_label: "رسالتك"
        }
    };

    let currentLang = localStorage.getItem('lang') || 'en';

    function applyLanguage(lang) {
        const t = translations[lang];

        // Flip Layout Direction
        if (lang === 'ar') {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'ar');
        } else {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', 'en');
        }

        if (langSpan) langSpan.textContent = t.btn_txt;

        // Translate elements
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                if (t[key].includes('<')) {
                    el.innerHTML = t[key];
                } else {
                    el.textContent = t[key];
                }
            }
        });

        // Update repeated elements like free_email
        document.querySelectorAll('[data-i18n="free_email"]').forEach(el => {
            if (t.free_email) el.textContent = t.free_email;
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (t[key]) el.setAttribute('placeholder', t[key]);
        });

        // Translate labels
        document.querySelectorAll('[data-i18n-label]').forEach(el => {
            const key = el.getAttribute('data-i18n-label');
            if (t[key]) el.textContent = t[key];
        });

    }

    // Apply language on page load
    applyLanguage(currentLang);


    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';

            localStorage.setItem('lang', currentLang);

            applyLanguage(currentLang);

            const event = new Event("languageChange");
            document.dispatchEvent(event);
        });
    }
});

window.addEventListener("load", () => {

    gsap.registerPlugin(TextPlugin, ScrollTrigger);

    // Helper: true letter-by-letter typing
    function typeLine(el, tl, speed = 0.06) {
        const text = el.textContent;
        el.textContent = "";
        el.classList.add("type-cursor");

        tl.to(el, {
            text: { value: text },
            duration: text.length * speed,
            ease: "none",
            onComplete: () => el.classList.remove("type-cursor")
        });
    }

    // Create timeline with ScrollTrigger
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero",
            start: "top 80%",
            toggleActions: "restart none restart none" // replay every time you scroll into the section
        },
        defaults: { ease: "power3.out" }
    });

    // Subtitle
    tl.from(".hero-sub", { y: 40, opacity: 0, duration: 0.8, delay: 0.2 });

    // Lines with typing effect
    const line1 = document.querySelector(".line-1 .type-text");
    const line2 = document.querySelector(".line-2 .type-text");
    const line3 = document.querySelector(".line-3 .type-text");

    tl.from(".line-1", { x: -60, opacity: 0, duration: 0.6 });
    typeLine(line1, tl);

    tl.from(".line-2", { x: 60, opacity: 0, duration: 0.6 });
    typeLine(line2, tl);

    tl.from(".line-3", { x: -60, opacity: 0, duration: 0.6 });
    typeLine(line3, tl);

    // Paragraph
    tl.from(".hero-desc", { y: 40, opacity: 0, duration: 0.6 });

    // Button
    tl.from(".hero-btn", { x: 60, opacity: 0, duration: 0.6 });

});

gsap.registerPlugin(ScrollTrigger);

gsap.from(".about-image", {
    scrollTrigger: {
        trigger: ".about-image",
        start: "top 80%", // animation starts when top of container reaches 80% of viewport
        toggleActions: "restart none restart none"
    },
    y: 150,           // start 100px below
    rotateY: 180,     // rotate around Y-axis 180 degrees
    opacity: 0,
    duration: 2.5,
    ease: "power2.out"
});

gsap.from(".legal-middle img", {
    scrollTrigger: {
        trigger: ".legal-middle",
        start: "top 80%",
        toggleActions: "restart none restart none"
    },
    y: 150,
    rotateY: 180,
    opacity: 0,
    duration: 2.5,
    ease: "power2.out",
    delay: 0.3 // small delay after map animation
});

gsap.from(".legal-right", {
    scrollTrigger: {
        trigger: ".legal-right",
        start: "top 80%",
        toggleActions: "restart none restart none"
    },
    y: 150,
    rotateY: 180,
    opacity: 0,
    duration: 2.5,
    ease: "power2.out",
    delay: 0.5 // small delay after map animation
});

gsap.from(".section-subtitle.line", {
    scrollTrigger: {
        trigger: ".section-subtitle",
        start: "top 90%",
        toggleActions: "play none none none"
    },
    y: -50, // from top
    opacity: 0,
    duration: 1,
    ease: "power2.out"
});

// Animate left image first
gsap.from("#about .about-content img", {
    scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
        toggleActions: "restart none restart none"
    },
    x: -200,         // from left
    opacity: 0,
    duration: 1.5,
    ease: "power2.out"
});

// Animate right column lines
const lines = gsap.utils.toArray("#about .col-lg-6 .line");

lines.forEach((line, i) => {
    // alternate directions: first line from right, next from left, etc.
    let direction = (i % 2 === 0) ? 100 : -100;

    gsap.from(line, {
        scrollTrigger: {
            trigger: "#about",
            start: "top 80%",
            toggleActions: "restart none restart none"
        },
        x: direction,
        y: 0,
        opacity: 0,
        duration: 1,
        delay: i * 0.2,
        ease: "power2.out"
    });
});

// Animate button last
const button = document.querySelector("#about .btn");

if (button) {
    gsap.from(button, {
        scrollTrigger: {
            trigger: "#about",
            start: "top 80%",
            toggleActions: "restart none restart none"
        },
        y: 50,
        opacity: 0,
        duration: 1,
        delay: lines.length * 0.2, // after all lines
        ease: "power2.out"
    });
}

gsap.registerPlugin(ScrollTrigger);


const cards = gsap.utils.toArray(".service-card");

// split cards into rows
const firstRow = cards.slice(0, 3);
const secondRow = cards.slice(3, 6);

// TIMELINE
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".services-grid",
        start: "top 80%",
        toggleActions: "restart none restart none"
    }
});

// 🔹 FIRST ROW: left → right + flip
firstRow.forEach((card, i) => {
    tl.fromTo(card,
        {
            opacity: 0,
            x: -80,
            rotateY: -90
        },
        {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 0.9,
            ease: "power3.out"
        },
        i * 0.25
    );
});

// 🔹 SECOND ROW: right → left + flip
secondRow.forEach((card, i) => {
    tl.fromTo(card,
        {
            opacity: 0,
            x: 80,
            rotateY: 90
        },
        {
            opacity: 1,
            x: 0,
            rotateY: 0,
            duration: 0.9,
            ease: "power3.out"
        },
        "+=0.15"
    );
});

document.addEventListener("DOMContentLoaded", () => {
    const track = document.getElementById("partnersTrack");
    if (!track) return;

    // Duplicate logos for seamless looping
    track.innerHTML += track.innerHTML;

    let speed = 1; // pixels per frame (adjust speed here)
    let position = 0;

    const isRTL = document.documentElement.dir === "rtl";

    function animate() {
        position += isRTL ? speed : -speed;

        const halfWidth = track.scrollWidth / 2;

        if (Math.abs(position) >= halfWidth) {
            position = 0;
        }

        track.style.transform = `translateX(${position}px)`;
        requestAnimationFrame(animate);
    }

    // Pause on hover
    track.addEventListener("mouseenter", () => speed = 0);
    track.addEventListener("mouseleave", () => speed = 0.5);

    animate();
});

document.addEventListener("DOMContentLoaded", () => {
    const track = document.getElementById("teamTrack");
    if (!track) return;

    // Duplicate items for seamless infinite scroll
    track.innerHTML += track.innerHTML;

    let x = 0;
    const speed = 1; // pixels per frame
    function loop() {
        x -= speed;

        // Reset when half of the scrollWidth (original items) is passed
        if (Math.abs(x) >= track.scrollWidth / 2) {
            x = 0;
        }

        track.style.transform = `translateX(${x}px)`;
        requestAnimationFrame(loop);
    }

    loop();

    // Optional: pause on hover
    track.parentElement.addEventListener("mouseenter", () => loopPaused = true);
    track.parentElement.addEventListener("mouseleave", () => loopPaused = false);
});

function initInfiniteScroll(trackSelector, speed = 0.5) {
    const track = document.querySelector(trackSelector);
    if (!track) return;

    let scrollPos = 0;
    let trackWidth;

    function setupTrack() {
        // Restore original HTML if already duplicated
        track.innerHTML = track.dataset.original || track.innerHTML;
        track.dataset.original = track.innerHTML; // store original content

        const items = Array.from(track.children);
        const viewportWidth = track.parentElement.offsetWidth;
        let totalWidth = track.scrollWidth;

        // Duplicate items until track is at least twice the viewport width
        while (totalWidth < viewportWidth * 2) {
            items.forEach(item => track.appendChild(item.cloneNode(true)));
            totalWidth = track.scrollWidth;
        }

        trackWidth = totalWidth / 2; // width of one set of items
        scrollPos = 0;
    }

    function animate() {
        const isRTL = document.documentElement.dir === "rtl";
        scrollPos += speed;

        if (scrollPos >= trackWidth) scrollPos = 0;

        track.style.transform = isRTL
            ? `translateX(${scrollPos}px)`
            : `translateX(-${scrollPos}px)`;

        requestAnimationFrame(animate);
    }

    setupTrack();
    animate();

    // Recalculate on window resize
    window.addEventListener("resize", setupTrack);

    // Recalculate when language changes
    document.addEventListener("languageChange", setupTrack);

    // Pause on hover
    track.parentElement.addEventListener("mouseenter", () => speed = 0);
    track.parentElement.addEventListener("mouseleave", () => speed = 0.5);
}

// Initialize the team and partners sliders
document.addEventListener("DOMContentLoaded", () => {
    initInfiniteScroll(".team-track", 0.9);
    initInfiniteScroll(".partners-track", 0.9);
});

// Trigger this after changing language
// Example: after your applyLanguage() function
const languageChangeEvent = new Event("languageChange");
document.dispatchEvent(languageChangeEvent);

function sendEmail(event) {
    event.preventDefault(); // stop normal form submit

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const recipient = "ferdenandibraheemsabado@smartinboxtech.site"; 
    const subject = encodeURIComponent("New Contact Form Message");
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
}






