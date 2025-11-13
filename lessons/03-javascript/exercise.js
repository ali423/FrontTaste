// 🎯 تمرین: منطق ماشین حساب

// TODO: انتخاب المنت‌ها
const display = document.getElementById('display');
const clearBtn = document.getElementById('clear');
const equalsBtn = document.getElementById('equals');
const numberBtns = document.querySelectorAll('[data-number]');
const operatorBtns = document.querySelectorAll('[data-operator]');

// TODO: متغیرهای مورد نیاز
let currentNumber = '0';
let previousNumber = '';
let operator = null;

// TODO: تابع به‌روزرسانی صفحه نمایش
function updateDisplay() {
    // TODO: نمایش currentNumber روی صفحه
}

// TODO: تابع اضافه کردن عدد
function appendNumber(number) {
    // TODO: اگه صفحه 0 هست، جایگزین کن، وگرنه اضافه کن
    // TODO: updateDisplay() رو صدا بزن
}

// TODO: تابع انتخاب عملگر
function selectOperator(op) {
    // TODO: اگه operator قبلی داریم، اول محاسبه کن
    // TODO: previousNumber رو تنظیم کن
    // TODO: operator رو تنظیم کن
    // TODO: currentNumber رو ریست کن
}

// TODO: تابع محاسبه
function calculate() {
    // TODO: بر اساس operator، محاسبه انجام بده
    // TODO: نتیجه رو نمایش بده
    // TODO: متغیرها رو ریست کن
}

// TODO: تابع پاک کردن
function clear() {
    // TODO: همه متغیرها رو ریست کن
    // TODO: updateDisplay() رو صدا بزن
}

// TODO: Event Listeners
// دکمه‌های اعداد
numberBtns.forEach(btn => {
    // TODO: addEventListener برای کلیک
});

// دکمه‌های عملگر
operatorBtns.forEach(btn => {
    // TODO: addEventListener برای کلیک
});

// دکمه مساوی
// TODO: addEventListener برای equals

// دکمه پاک کردن
// TODO: addEventListener برای clear

// اجرای اولیه
updateDisplay();

console.log('ماشین حساب آماده است! 🧮');

