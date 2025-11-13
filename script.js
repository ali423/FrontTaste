// انیمیشن ساده برای کارت‌های درس
document.addEventListener('DOMContentLoaded', function() {
    const lessonCards = document.querySelectorAll('.lesson-card');
    
    // انیمیشن ظاهر شدن کارت‌ها
    lessonCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(50px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
        }, index * 150);
    });

    // افکت کلیک روی دکمه‌ها
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // ایجاد افکت موج
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
});

// پیام تشویقی در کنسول برای کسایی که کنجکاون!
console.log('🎨 سلام توی کنسول! اگه اینجا رو باز کردی، یعنی کنجکاوی! این خیلی خوبه! 🚀');
console.log('💡 نکته: توی دوره JavaScript یاد میگیری که چطور از کنسول استفاده کنی!');

