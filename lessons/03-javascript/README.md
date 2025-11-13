# 🟡 مرحله ۳: JavaScript - تعامل و هوشمندی

## ⚡ JavaScript چیه؟

**JavaScript** زبان برنامه‌نویسی وب هست که صفحات وب رو زنده و هوشمند میکنه!

یادته گفتیم:
- 🏗️ HTML = اسکلت و دیوارهای خونه
- 🎨 CSS = رنگ و دکوراسیون خونه
- ⚡ **JavaScript = برق و سیستم هوشمند خونه** ← الان اینجاییم!

با JavaScript میتونی:
- ✅ به کلیک‌های کاربر واکنش نشون بدی
- ✅ محتوای صفحه رو تغییر بدی بدون رفرش
- ✅ محاسبات انجام بدی
- ✅ اطلاعات رو ذخیره کنی
- ✅ انیمیشن‌های پیچیده بسازی
- ✅ با سرورها ارتباط برقرار کنی

---

## 📖 مفاهیم اصلی

### 1️⃣ متغیرها (Variables)

متغیرها جعبه‌هایی هستن که میتونی توشون چیزهایی ذخیره کنی:

```javascript
// سه راه تعریف متغیر:
let name = "علی";           // قابل تغییر
const age = 25;            // ثابت (تغییر نمیکنه)
var city = "تهران";        // قدیمی (استفاده نکن)

// بهترین روش: let و const
let score = 100;
score = 150;  // OK!

const pi = 3.14;
// pi = 3.15;  // ❌ خطا! const تغییر نمیکنه
```

### 2️⃣ انواع داده (Data Types)

```javascript
// عدد (Number)
let age = 25;
let price = 99.99;

// متن (String)
let name = "علی";
let message = 'سلام!';

// درست/غلط (Boolean)
let isStudent = true;
let hasJob = false;

// آرایه (Array)
let fruits = ["سیب", "موز", "پرتقال"];
let numbers = [1, 2, 3, 4, 5];

// شیء (Object)
let person = {
    name: "علی",
    age: 25,
    city: "تهران"
};
```

### 3️⃣ عملگرها (Operators)

```javascript
// ریاضی
let sum = 10 + 5;      // 15
let diff = 10 - 5;     // 5
let product = 10 * 5;  // 50
let quotient = 10 / 5; // 2

// مقایسه
10 === 10  // true (برابره)
10 !== 5   // true (برابر نیست)
10 > 5     // true (بزرگتره)
10 < 5     // false (کوچکتره)

// منطقی
true && false  // false (و)
true || false  // true (یا)
!true          // false (نه)
```

### 4️⃣ شرط‌ها (Conditionals)

```javascript
let age = 18;

if (age >= 18) {
    console.log("شما بزرگسال هستید");
} else {
    console.log("شما نوجوان هستید");
}

// شرط سه‌گانه
let status = age >= 18 ? "بزرگسال" : "نوجوان";
```

### 5️⃣ حلقه‌ها (Loops)

```javascript
// حلقه for
for (let i = 0; i < 5; i++) {
    console.log(i);  // 0, 1, 2, 3, 4
}

// حلقه روی آرایه
let fruits = ["سیب", "موز", "پرتقال"];
for (let fruit of fruits) {
    console.log(fruit);
}
```

### 6️⃣ توابع (Functions)

```javascript
// تعریف تابع
function sayHello(name) {
    return "سلام " + name + "!";
}

// فراخوانی تابع
let greeting = sayHello("علی");  // "سلام علی!"

// Arrow Function (جدیدتر)
const add = (a, b) => a + b;
let result = add(5, 3);  // 8
```

### 7️⃣ کار با DOM

**DOM** یعنی تغییر دادن صفحه HTML با JavaScript!

```javascript
// انتخاب المنت
let title = document.getElementById("title");
let button = document.querySelector(".btn");
let allParagraphs = document.querySelectorAll("p");

// تغییر محتوا
title.textContent = "عنوان جدید";
title.innerHTML = "<strong>عنوان ضخیم</strong>";

// تغییر استایل
button.style.backgroundColor = "blue";
button.style.color = "white";

// اضافه/حذف کلاس
button.classList.add("active");
button.classList.remove("hidden");
button.classList.toggle("open");
```

### 8️⃣ Event Listeners (گوش دادن به رویدادها)

```javascript
// کلیک
button.addEventListener("click", function() {
    alert("دکمه کلیک شد!");
});

// یا با Arrow Function
button.addEventListener("click", () => {
    console.log("کلیک!");
});

// رویدادهای دیگه
input.addEventListener("input", () => {
    console.log("در حال تایپ...");
});

input.addEventListener("focus", () => {
    console.log("فوکوس شد!");
});
```

### 9️⃣ مثال کامل

```javascript
// HTML:
// <button id="counter-btn">کلیک کن: 0</button>

let count = 0;
const button = document.getElementById("counter-btn");

button.addEventListener("click", () => {
    count++;
    button.textContent = `کلیک کن: ${count}`;
});
```

---

## 🎯 تمرین ۳: ساخت ماشین حساب

### چی میخوایم بسازیم؟

یک ماشین حساب ساده که بتونه:
- ✅ جمع، تفریق، ضرب و تقسیم انجام بده
- ✅ صفحه نمایش داشته باشه
- ✅ دکمه‌های اعداد و عملگرها داشته باشه
- ✅ دکمه Clear برای پاک کردن

### 🎨 طرح تمرین

```
┌─────────────────────────────┐
│                             │
│    ┌───────────────────┐   │
│    │  0                │   │  ← صفحه نمایش
│    └───────────────────┘   │
│                             │
│    ┌───┐ ┌───┐ ┌───┐ ┌───┐│
│    │ 7 │ │ 8 │ │ 9 │ │ ÷ ││
│    └───┘ └───┘ └───┘ └───┘│
│    ┌───┐ ┌───┐ ┌───┐ ┌───┐│
│    │ 4 │ │ 5 │ │ 6 │ │ × ││
│    └───┘ └───┘ └───┘ └───┘│
│    ┌───┐ ┌───┐ ┌───┐ ┌───┐│
│    │ 1 │ │ 2 │ │ 3 │ │ - ││
│    └───┘ └───┘ └───┘ └───┘│
│    ┌───┐ ┌───┐ ┌───┐ ┌───┐│
│    │ C │ │ 0 │ │ = │ │ + ││
│    └───┘ └───┘ └───┘ └───┘│
└─────────────────────────────┘
```

### 📝 دستورالعمل

1. فایل‌های `exercise.html`, `exercise.css`, `exercise.js` رو باز کن
2. HTML رو کامل کن (دکمه‌ها و صفحه نمایش)
3. CSS رو بنویس و زیباش کن
4. JavaScript رو بنویس:
   - تابع برای اضافه کردن عدد به صفحه نمایش
   - تابع برای عملگرها (+, -, ×, ÷)
   - تابع برای محاسبه (دکمه =)
   - تابع برای پاک کردن (دکمه C)
5. Event Listener به همه دکمه‌ها اضافه کن

### 💡 نکات

- از `eval()` استفاده نکن! (امن نیست)
- خطاهای تقسیم بر صفر رو مدیریت کن
- میتونی از متغیرهایی مثل `currentNumber`, `previousNumber`, `operator` استفاده کنی

---

## 🚀 شروع تمرین

فایل‌ها رو باز کن و شروع کن!

**چالش اضافی:**
- دکمه پاک کردن آخرین رقم (Backspace)
- پشتیبانی از کیبورد
- تاریخچه محاسبات

اگه گیر کردی، به فایل‌های solution نگاه کن!

---

## ✅ چک‌لیست تکمیل

- [ ] دکمه‌های اعداد کار میکنن
- [ ] عملگرها کار میکنن
- [ ] دکمه = نتیجه رو نشون میده
- [ ] دکمه C همه چیز رو پاک میکنه
- [ ] خطاها مدیریت میشن (مثل تقسیم بر صفر)
- [ ] طراحی زیبا و کاربرپسند هست
- [ ] از نتیجه راضی هستی! 🎉

**تبریک میگم!** 🎊 الان میدونی HTML, CSS و JavaScript رو!

آماده‌ای برای پروژه نهایی؟ یک چیز واقعی و هیجان‌انگیز بسازیم! 🚀

👉 **برو به `lessons/04-final-project/README.md`**

