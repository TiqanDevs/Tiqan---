// // كود جديد لإخفاء شاشة Splash Screen بعد مدة زمنية محددة
// window.addEventListener('load', function() {
//     const splashScreen = document.getElementById('splash-screen');
//     if (splashScreen) {
//         // تحديد أقل مدة زمنية لظهور الشاشة (بالمللي ثانية)
//         const minDisplayTime = 3000; // مثال: 3 ثوانٍ

//         // إخفاء الشاشة بعد انتهاء هذه المدة
//         setTimeout(function() {
//             splashScreen.classList.add('fade-out');
//             setTimeout(() => {
//                 splashScreen.remove();
//             }, 500);
//         }, minDisplayTime);
//     }
// });


document.addEventListener('DOMContentLoaded', function() {
    // === التحكم في قائمة التنقل (الهيدر) على الموبايل ===
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) { // التأكد من وجود العناصر قبل التعامل معها
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        // إغلاق القائمة عند النقر على أي رابط داخلها (مفيد للموبايل)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }

    // === التحكم في النافذة المنبثقة (Modal) ===
    // جلب جميع الأزرار التي تحمل الفئة 'open-modal-btn'
    // الآن الكود يبحث عن كلا الفئتين لفتح النافذة المنبثقة
    const openModalBtns = document.querySelectorAll('.open-modal-btn, .open-contact-modal');
    // جلب النافذة المنبثقة نفسها (تأكد أن الـ ID هو 'socialModal' في الـ HTML)
    const socialModal = document.getElementById('socialModal');
    // جلب زر الإغلاق داخل النافذة المنبثقة
    const closeButton = document.querySelector('.modal .close-button'); // أفضل لخصوصية أكبر

    // التأكد من وجود العناصر قبل إضافة المستمعين
    if (socialModal && closeButton) {
        // إضافة مستمع حدث لكل زر من الأزرار اللي ليها الفئة 'open-modal-btn'
        openModalBtns.forEach(button => {
            button.addEventListener('click', function() {
                socialModal.classList.add('show'); // إضافة الفئة 'show' لإظهار النافذة
                // لمنع التمرير (scroll) في الخلفية عند فتح المودال
                document.body.style.overflow = 'hidden';
            });
        });

        // دالة لإغلاق المودال
        function closeModal() {
            socialModal.classList.remove('show'); // إزالة الفئة 'show' لإخفاء النافذة
            // لإعادة تمكين التمرير في الخلفية
            document.body.style.overflow = ''; // أو 'auto'
        }

        // إغلاق النافذة عند الضغط على زر الإغلاق (X)
        closeButton.addEventListener('click', closeModal);

        // إغلاق النافذة عند الضغط خارجها (على overlay)
        window.addEventListener('click', function(event) {
            if (event.target == socialModal) {
                closeModal();
            }
        });

        // إغلاق النافذة عند الضغط على زر Esc (اختياري، بس بيحسن تجربة المستخدم)
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && socialModal.classList.contains('show')) {
                closeModal();
            }
        });
    }

    // === تهيئة مكتبة AOS (Animate On Scroll) ===
    // تأكد إنك ضايف سكريبت AOS في الـ HTML قبل ده (شفته موجود عندك)
    AOS.init({
        duration: 800, // مدة الحركة بالمللي ثانية
        once: true, // الحركات تشتغل مرة واحدة بس عند التمرير
        easing: 'ease-in-out', // نوع التباطؤ والتسارع
    });
});