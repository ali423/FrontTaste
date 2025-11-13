# 💡 نکات و ترفندها

## نکات VS Code

### میانبرهای کاربردی
- `Cmd/Ctrl + /` - کامنت کردن/برداشتن کامنت
- `Alt + Up/Down` - جابجا کردن خط
- `Shift + Alt + Down` - کپی کردن خط
- `Cmd/Ctrl + D` - انتخاب کلمه بعدی مشابه
- `Cmd/Ctrl + Shift + K` - پاک کردن خط
- `Cmd/Ctrl + P` - جستجوی سریع فایل

### Emmet (نوشتن سریع HTML)
- `div.container` + Tab → `<div class="container"></div>`
- `ul>li*5` + Tab → لیست با 5 آیتم
- `div#main` + Tab → `<div id="main"></div>`
- `p.text.big` + Tab → `<p class="text big"></p>`

---

## نکات HTML

### تگ‌های Semantic بهتره:
```html
❌ <div class="header">
✅ <header>

❌ <div class="footer">
✅ <footer>

❌ <div class="article">
✅ <article>
```

### Alt برای تصاویر همیشه:
```html
✅ <img src="photo.jpg" alt="توضیح عکس">
❌ <img src="photo.jpg">
```

---

## نکات CSS

### استفاده از متغیرها:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
}

.button {
    background: var(--primary-color);
}
```

### Flexbox برای چیدمان:
```css
/* وسط‌چین کامل */
.container {
    display: flex;
    justify-content: center;
    align-items: center;
}

/* فضا بین آیتم‌ها */
.container {
    display: flex;
    gap: 20px;
}
```

### ترتیب CSS:
```css
.element {
    /* Position */
    position: relative;
    top: 0;
    
    /* Display & Box Model */
    display: flex;
    width: 100px;
    padding: 10px;
    margin: 10px;
    
    /* Color */
    background: white;
    color: black;
    
    /* Text */
    font-size: 16px;
    text-align: center;
    
    /* Other */
    cursor: pointer;
    transition: all 0.3s;
}
```

---

## نکات JavaScript

### const و let، نه var:
```javascript
✅ const name = "علی";
✅ let age = 25;
❌ var city = "تهران";
```

### Arrow Functions:
```javascript
// قدیمی
function add(a, b) {
    return a + b;
}

// جدید و کوتاه‌تر
const add = (a, b) => a + b;
```

### Template Literals:
```javascript
// قدیمی
const greeting = "سلام " + name + "!";

// جدید
const greeting = `سلام ${name}!`;
```

### آرایه‌ها:
```javascript
const numbers = [1, 2, 3, 4, 5];

// حلقه روی آرایه
numbers.forEach(num => {
    console.log(num);
});

// تبدیل آرایه
const doubled = numbers.map(num => num * 2);

// فیلتر کردن
const evens = numbers.filter(num => num % 2 === 0);
```

### کار با DOM:
```javascript
// انتخاب
const el = document.querySelector('.class');
const els = document.querySelectorAll('.class');

// تغییر محتوا
el.textContent = 'متن جدید';
el.innerHTML = '<strong>متن ضخیم</strong>';

// تغییر استایل
el.style.color = 'red';
el.classList.add('active');
el.classList.toggle('open');
```

---

## نکات طراحی

### پالت رنگی
- استفاده از سایت‌های مثل [coolors.co](https://coolors.co)
- نگه داشتن 2-3 رنگ اصلی
- استفاده از سایه‌های مختلف یک رنگ

### فونت
- فارسی: Vazirmatn, Estedad, IRANSans
- انگلیسی: Inter, Roboto, Poppins
- حداکثر 2 فونت در یک پروژه

### فاصله‌گذاری
- استفاده از اعداد مضرب 4 یا 8: 8px, 16px, 24px, 32px
- فاصله یکنواخت در کل پروژه

### رنگ متن
- متن اصلی: `#333333`
- متن ثانویه: `#666666`
- متن کم‌رنگ: `#999999`
- روی پس‌زمینه تیره: `#ffffff`

---

## ابزارهای مفید

### آنلاین
- [CodePen](https://codepen.io) - تست سریع کد
- [CSS Gradient](https://cssgradient.io) - ساخت گرادیانت
- [Font Awesome](https://fontawesome.com) - آیکون‌ها
- [Unsplash](https://unsplash.com) - عکس رایگان
- [Can I Use](https://caniuse.com) - پشتیبانی مرورگرها

### فارسی
- [ورگ](https://v6rg.com) - فونت فارسی
- [راستچین](https://github.com/rastikerdar) - فونت‌های متن‌باز

---

## Debug کردن

### Console
```javascript
// لاگ ساده
console.log('پیام');

// لاگ متغیر
console.log('مقدار:', value);

// لاگ آبجکت
console.table(object);

// خطا
console.error('مشکلی پیش اومد!');

// هشدار
console.warn('مراقب باش!');
```

### Debugger
```javascript
function myFunction() {
    debugger; // اینجا متوقف میشه
    // ...
}
```

---

## بهترین روش‌ها (Best Practices)

### HTML
- ✅ استفاده از تگ‌های semantic
- ✅ همیشه alt برای تصاویر
- ✅ کد تمیز و خوانا
- ✅ ایندنت (تورفتگی) مناسب

### CSS
- ✅ استفاده از class به جای id
- ✅ نام‌گذاری معنادار
- ✅ کامنت گذاشتن
- ✅ سازماندهی منطقی

### JavaScript
- ✅ استفاده از const/let
- ✅ نام‌گذاری camelCase
- ✅ توابع کوچک و تک‌منظوره
- ✅ مدیریت خطاها

---

## چک‌لیست قبل از تحویل پروژه

- [ ] تمام فایل‌ها ذخیره شدن
- [ ] کد تمیز و مرتب هست
- [ ] کامنت‌های لازم نوشته شدن
- [ ] روی مرورگرهای مختلف تست شد
- [ ] روی سایزهای مختلف صفحه تست شد (Responsive)
- [ ] هیچ خطایی در Console نیست
- [ ] لینک‌ها و دکمه‌ها کار میکنن
- [ ] متن‌ها بدون غلط املایی هستن

---

**این نکات رو نگه دار! خیلی بهت کمک میکنن! 💪**

