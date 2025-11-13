// مثال ۳: شمارنده
let count = 0;

const counterDisplay = document.getElementById('counter');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');

incrementBtn.addEventListener('click', () => {
    count++;
    counterDisplay.textContent = count;
});

decrementBtn.addEventListener('click', () => {
    count--;
    counterDisplay.textContent = count;
});

resetBtn.addEventListener('click', () => {
    count = 0;
    counterDisplay.textContent = count;
});

// مثال ۴: سلام بگو
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const output = document.getElementById('output');

greetBtn.addEventListener('click', () => {
    const name = nameInput.value;
    if (name) {
        output.innerHTML = `<h3>سلام ${name}! 👋</h3><p>خوش اومدی به دنیای JavaScript!</p>`;
    } else {
        output.innerHTML = '<p style="color: red;">لطفا اسمت رو بنویس! 😊</p>';
    }
});

// اینتر هم کار کنه
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        greetBtn.click();
    }
});

// مثال ۵: تغییر رنگ
function changeColor(color) {
    const colorBox = document.getElementById('colorBox');
    colorBox.style.backgroundColor = color;
}

// مثال ۶: نمایش/مخفی
const toggleBtn = document.getElementById('toggleBtn');
const toggleText = document.getElementById('toggleText');

toggleBtn.addEventListener('click', () => {
    if (toggleText.style.display === 'none') {
        toggleText.style.display = 'block';
    } else {
        toggleText.style.display = 'none';
    }
});

// پیام خوش‌آمدگویی در کنسول
console.log('🎉 جاوا اسکریپت بارگذاری شد!');
console.log('💡 نکته: F12 رو بزن تا Developer Tools رو ببینی!');

// یک تابع کمکی برای نمایش در کنسول
function logMessage(message) {
    console.log(`📝 ${message}`);
}

logMessage('الان داری JavaScript یاد میگیری! 🚀');

