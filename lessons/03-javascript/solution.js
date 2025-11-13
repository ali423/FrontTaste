// انتخاب المنت‌ها
const display = document.getElementById('display');
const clearBtn = document.getElementById('clear');
const equalsBtn = document.getElementById('equals');
const numberBtns = document.querySelectorAll('[data-number]');
const operatorBtns = document.querySelectorAll('[data-operator]');

// متغیرهای ماشین حساب
let currentNumber = '0';
let previousNumber = '';
let operator = null;
let shouldResetDisplay = false;

// به‌روزرسانی صفحه نمایش
function updateDisplay() {
    display.textContent = currentNumber;
}

// اضافه کردن عدد
function appendNumber(number) {
    if (currentNumber === '0' || shouldResetDisplay) {
        currentNumber = number;
        shouldResetDisplay = false;
    } else {
        currentNumber += number;
    }
    updateDisplay();
}

// انتخاب عملگر
function selectOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }
    
    previousNumber = currentNumber;
    operator = op;
    shouldResetDisplay = true;
}

// محاسبه
function calculate() {
    if (operator === null || shouldResetDisplay) return;
    
    const prev = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);
    
    if (isNaN(prev) || isNaN(current)) return;
    
    let result;
    
    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert('نمیتونی بر صفر تقسیم کنی! 🚫');
                clear();
                return;
            }
            result = prev / current;
            break;
        default:
            return;
    }
    
    // گرد کردن به ۸ رقم اعشار
    currentNumber = Math.round(result * 100000000) / 100000000 + '';
    operator = null;
    previousNumber = '';
    shouldResetDisplay = true;
    updateDisplay();
}

// پاک کردن
function clear() {
    currentNumber = '0';
    previousNumber = '';
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

// Event Listeners - دکمه‌های اعداد
numberBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        appendNumber(btn.dataset.number);
    });
});

// Event Listeners - دکمه‌های عملگر
operatorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        selectOperator(btn.dataset.operator);
    });
});

// Event Listener - دکمه مساوی
equalsBtn.addEventListener('click', calculate);

// Event Listener - دکمه پاک کردن
clearBtn.addEventListener('click', clear);

// پشتیبانی از کیبورد
document.addEventListener('keydown', (e) => {
    // اعداد
    if (e.key >= '0' && e.key <= '9') {
        appendNumber(e.key);
    }
    
    // عملگرها
    if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        selectOperator(e.key);
    }
    
    // مساوی
    if (e.key === 'Enter' || e.key === '=') {
        calculate();
    }
    
    // پاک کردن
    if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clear();
    }
    
    // Backspace
    if (e.key === 'Backspace') {
        if (currentNumber.length > 1) {
            currentNumber = currentNumber.slice(0, -1);
        } else {
            currentNumber = '0';
        }
        updateDisplay();
    }
});

// اجرای اولیه
updateDisplay();

// پیام در کنسول
console.log('🧮 ماشین حساب آماده است!');
console.log('💡 میتونی از کیبورد استفاده کنی:');
console.log('  - اعداد: 0-9');
console.log('  - عملگرها: +, -, *, /');
console.log('  - محاسبه: Enter یا =');
console.log('  - پاک کردن: Esc یا C');
console.log('  - پاک کردن آخرین رقم: Backspace');

