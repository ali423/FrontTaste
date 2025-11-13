# 📁 ساختار پروژه

## نمای کلی

```
Front-test/
│
├── 📄 index.html                  # صفحه اصلی پروژه
├── 🎨 styles.css                  # استایل صفحه اصلی
├── ⚡ script.js                   # جاوااسکریپت صفحه اصلی
│
├── 📖 README.md                   # راهنمای اصلی پروژه
├── 🚀 HOW-TO-START.md            # راهنمای شروع کار
├── 💡 TIPS-AND-TRICKS.md         # نکات و ترفندها
├── 📝 FEEDBACK.md                # فرم بازخورد
├── 📂 PROJECT-STRUCTURE.md       # این فایل!
├── 🎉 congratulations.html       # صفحه تبریک
├── 🙈 .gitignore                 # فایل‌های نادیده گرفته شده Git
│
└── 📚 lessons/                   # پوشه دروس
    │
    ├── 01-html/                  # مرحله ۱: HTML
    │   ├── README.md            # راهنمای درس HTML
    │   ├── example.html         # مثال‌های HTML
    │   ├── exercise.html        # تمرین HTML
    │   └── solution.html        # راه‌حل تمرین
    │
    ├── 02-css/                   # مرحله ۲: CSS
    │   ├── README.md            # راهنمای درس CSS
    │   ├── example.html         # مثال‌های CSS
    │   ├── example.css          # استایل مثال‌ها
    │   ├── exercise.html        # تمرین CSS
    │   ├── exercise.css         # استایل تمرین (خالی)
    │   ├── solution.html        # راه‌حل تمرین
    │   └── solution.css         # استایل راه‌حل
    │
    ├── 03-javascript/            # مرحله ۳: JavaScript
    │   ├── README.md            # راهنمای درس JavaScript
    │   ├── example.html         # مثال‌های JavaScript
    │   ├── example.js           # کدهای مثال
    │   ├── exercise.html        # تمرین ماشین حساب
    │   ├── exercise.css         # استایل تمرین (خالی)
    │   ├── exercise.js          # کد تمرین (خالی)
    │   ├── solution.html        # راه‌حل ماشین حساب
    │   ├── solution.css         # استایل راه‌حل
    │   └── solution.js          # کد راه‌حل
    │
    └── 04-final-project/         # مرحله ۴: پروژه نهایی
        ├── README.md            # راهنمای پروژه نهایی
        ├── template.html        # تمپلیت پروژه
        ├── template.css         # استایل تمپلیت (نیمه‌کامل)
        ├── template.js          # کد تمپلیت (نیمه‌کامل)
        ├── solution.html        # راه‌حل کامل
        ├── solution.css         # استایل کامل
        └── solution.js          # کد کامل
```

---

## توضیح فایل‌ها

### 📄 فایل‌های اصلی

#### `index.html`
صفحه خوش‌آمدگویی و نمای کلی پروژه. از اینجا شروع کنید!

#### `README.md`
راهنمای جامع پروژه شامل:
- معرفی پروژه
- پیش‌نیازها
- مسیر یادگیری
- نکات مهم

#### `HOW-TO-START.md`
راهنمای قدم‌به‌قدم برای شروع کار:
- نصب ابزارها
- باز کردن پروژه
- اجرای فایل‌ها
- حل مشکلات رایج

#### `TIPS-AND-TRICKS.md`
نکات و ترفندهای کاربردی برای:
- VS Code
- HTML/CSS/JavaScript
- طراحی
- Debug کردن

#### `FEEDBACK.md`
فرم بازخورد برای ارزیابی دوره

#### `congratulations.html`
صفحه تبریک برای پایان دوره (با انیمیشن! 🎉)

---

## 📚 ساختار هر درس

هر درس شامل:

### 📖 `README.md`
- توضیح مفاهیم
- مثال‌های کد
- توضیح تمرین
- چک‌لیست تکمیل

### 🎯 `example.*`
- مثال‌های عملی
- کد قابل اجرا
- نمایش مفاهیم

### ✍️ `exercise.*`
- تمرین عملی
- TODO ها
- راهنمای انجام

### ✅ `solution.*`
- راه‌حل کامل
- کد تمیز و توضیح‌دار
- بهترین روش‌ها

---

## 🎯 مسیر پیشنهادی

```
شروع
  ↓
📄 index.html را باز کنید
  ↓
📖 README.md را بخوانید
  ↓
🚀 HOW-TO-START.md را بخوانید
  ↓
📚 lessons/01-html/README.md
  ↓
✍️ تمرین HTML
  ↓
📚 lessons/02-css/README.md
  ↓
✍️ تمرین CSS
  ↓
📚 lessons/03-javascript/README.md
  ↓
✍️ تمرین JavaScript (ماشین حساب)
  ↓
📚 lessons/04-final-project/README.md
  ↓
🚀 پروژه نهایی (برنامه آب و هوا)
  ↓
🎉 congratulations.html
  ↓
📝 FEEDBACK.md
```

---

## 💾 حجم فایل‌ها

تمام فایل‌ها سبک و بدون وابستگی خارجی هستند:
- **HTML فایل‌ها:** حدود 1-5 KB هرکدام
- **CSS فایل‌ها:** حدود 2-8 KB هرکدام
- **JS فایل‌ها:** حدود 2-6 KB هرکدام
- **MD فایل‌ها:** حدود 5-15 KB هرکدام

**کل پروژه:** کمتر از 500 KB

---

## 🌐 وابستگی‌ها

### آنلاین (CDN):
- **فونت فارسی:** Vazirmatn از Google Fonts
- **API:** OpenWeatherMap (رایگان)

### محلی (Local):
- **هیچ وابستگی محلی ندارد**
- **npm یا Node.js نیاز نیست**
- **فقط مرورگر و ویرایشگر متن کافیه**

---

## 🔧 سفارشی‌سازی

### رنگ‌ها
رنگ‌های اصلی در فایل‌های CSS:
```css
/* رنگ اصلی */
#667eea

/* رنگ ثانویه */
#764ba2

/* متن */
#333333

/* پس‌زمینه */
#f8f9fa
```

### فونت
تغییر فونت در تگ `<head>`:
```html
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:...');
```

---

## 📱 Responsive

تمام صفحات Responsive هستند و روی موبایل، تبلت و دسکتاپ به خوبی کار میکنن.

Breakpoints:
- **موبایل:** < 480px
- **تبلت:** 480px - 768px
- **دسکتاپ:** > 768px

---

## 🚀 استقرار (Deployment)

این پروژه یک Static Site هست و میتونی روی:
- **GitHub Pages** (رایگان)
- **Netlify** (رایگان)
- **Vercel** (رایگان)
- **هر هاست ساده**

مستقرش کنی.

---

## 📝 لایسنس

این پروژه برای یادگیری و آموزش ساخته شده.
آزادانه ازش استفاده کنید، تغییرش بدید، و به اشتراک بذارید! 💚

---

**سوال داری؟ به `README.md` یا `HOW-TO-START.md` مراجعه کن!** 📚

